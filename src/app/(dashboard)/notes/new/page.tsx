"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft, Sparkles, Loader2, Copy, Save } from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

type NoteType = "SOAP" | "DAP" | "Progress Note" | "Treatment Plan";

interface ClientOption {
  id: string;
  full_name: string;
  diagnosis: string | null;
}

export default function NewNotePage() {
  const [noteType, setNoteType] = useState<NoteType>("SOAP");
  const [clientId, setClientId] = useState<string>("");
  const [sessionHighlights, setSessionHighlights] = useState("");
  const [generatedContent, setGeneratedContent] = useState("");
  const [generating, setGenerating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [clients, setClients] = useState<ClientOption[]>([]);
  const router = useRouter();
  const searchParams = useSearchParams();
  const supabase = createClient();

  useEffect(() => {
    const fetchClients = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data } = await supabase
        .from("clients")
        .select("id, full_name, diagnosis")
        .eq("user_id", user.id)
        .order("full_name");

      if (data) setClients(data);
    };
    fetchClients();

    const preselectedClient = searchParams.get("clientId");
    if (preselectedClient) setClientId(preselectedClient);
  }, [searchParams, supabase]);

  const handleGenerate = async () => {
    if (!sessionHighlights.trim()) {
      toast.error("Please enter session highlights");
      return;
    }

    setGenerating(true);
    setGeneratedContent("");

    try {
      const response = await fetch("/api/generate-note", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          noteType,
          sessionHighlights,
          clientId: clientId || undefined,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate note");
      }

      setGeneratedContent(data.content);
      toast.success("Note generated successfully!");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to generate note");
    } finally {
      setGenerating(false);
    }
  };

  const handleSave = async () => {
    if (!generatedContent) {
      toast.error("Generate a note first");
      return;
    }

    setSaving(true);

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      toast.error("You must be logged in");
      setSaving(false);
      return;
    }

    const selectedClient = clients.find(c => c.id === clientId);

    const { error } = await supabase.from("notes").insert({
      user_id: user.id,
      client_id: clientId || null,
      client_name: selectedClient?.full_name || null,
      note_type: noteType,
      session_highlights: sessionHighlights,
      generated_content: generatedContent,
    });

    if (error) {
      toast.error("Failed to save note: " + error.message);
      setSaving(false);
      return;
    }

    toast.success("Note saved successfully!");
    router.push("/notes");
    router.refresh();
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedContent);
    toast.success("Copied to clipboard!");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/notes">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Generate Note</h1>
          <p className="text-muted-foreground">Create a clinical note using AI</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Session Details</CardTitle>
              <CardDescription>Enter the details for your clinical note</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Note Type</Label>
                <Select value={noteType} onValueChange={(v) => setNoteType(v as NoteType)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="SOAP">SOAP Note</SelectItem>
                    <SelectItem value="DAP">DAP Note</SelectItem>
                    <SelectItem value="Progress Note">Progress Note</SelectItem>
                    <SelectItem value="Treatment Plan">Treatment Plan</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Client (Optional)</Label>
                <Select value={clientId} onValueChange={setClientId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a client..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No client</SelectItem>
                    {clients.map((client) => (
                      <SelectItem key={client.id} value={client.id}>
                        {client.full_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="highlights">Session Highlights *</Label>
                <Textarea
                  id="highlights"
                  placeholder="Describe the key points from the session: topics discussed, interventions used, client mood and behavior, progress observed, homework assigned, etc."
                  value={sessionHighlights}
                  onChange={(e) => setSessionHighlights(e.target.value)}
                  rows={8}
                  className="resize-none"
                />
                <p className="text-xs text-muted-foreground">
                  The more detail you provide, the better the generated note will be.
                </p>
              </div>

              <Button
                onClick={handleGenerate}
                disabled={generating || !sessionHighlights.trim()}
                className="w-full"
              >
                {generating ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                {generating ? "Generating..." : "Generate Note"}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="sticky top-24">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Generated Note</CardTitle>
                <CardDescription>
                  {generatedContent ? "Review and save your note" : "Your generated note will appear here"}
                </CardDescription>
              </div>
              {generatedContent && (
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={handleCopy}>
                    <Copy className="mr-2 h-4 w-4" />
                    Copy
                  </Button>
                  <Button size="sm" onClick={handleSave} disabled={saving}>
                    {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                    Save
                  </Button>
                </div>
              )}
            </CardHeader>
            <CardContent>
              {generatedContent ? (
                <div className="prose prose-sm max-w-none whitespace-pre-wrap text-sm">
                  {generatedContent}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <Sparkles className="h-12 w-12 text-muted-foreground/30" />
                  <p className="mt-4 text-muted-foreground">
                    Enter session highlights and click Generate to create your clinical note.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}