import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { generateNote, NoteType } from "@/lib/gemini";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Check subscription status
    const { data: profile } = await supabase
      .from("profiles")
      .select("subscription_status")
      .eq("id", user.id)
      .single();

    if (!profile || (profile.subscription_status !== "active" && profile.subscription_status !== "trialing")) {
      return NextResponse.json(
        { error: "Active subscription required. Please subscribe to generate notes." },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { noteType, sessionHighlights, clientId } = body;

    if (!noteType || !sessionHighlights) {
      return NextResponse.json(
        { error: "Note type and session highlights are required" },
        { status: 400 }
      );
    }

    // Get client info if provided
    let clientInfo: string | undefined;
    if (clientId && clientId !== "none") {
      const { data: client } = await supabase
        .from("clients")
        .select("full_name, diagnosis, date_of_birth")
        .eq("id", clientId)
        .eq("user_id", user.id)
        .single();

      if (client) {
        const parts = [`Name: ${client.full_name}`];
        if (client.diagnosis) parts.push(`Diagnosis: ${client.diagnosis}`);
        if (client.date_of_birth) parts.push(`DOB: ${client.date_of_birth}`);
        clientInfo = parts.join("\n");
      }
    }

    const content = await generateNote(
      noteType as NoteType,
      sessionHighlights,
      clientInfo
    );

    return NextResponse.json({ content });
  } catch (error) {
    console.error("Note generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate note. Please try again." },
      { status: 500 }
    );
  }
}