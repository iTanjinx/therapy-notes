import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, FileText, Sparkles, Clock, Mail, Phone, Calendar } from "lucide-react";
import ClientActions from "./client-actions";

export default async function ClientDetailPage({ params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: client } = await supabase
    .from("clients")
    .select("*")
    .eq("id", params.id)
    .eq("user_id", user!.id)
    .single();

  if (!client) {
    notFound();
  }

  const { data: notes } = await supabase
    .from("notes")
    .select("*")
    .eq("client_id", client.id)
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/clients">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight">{client.full_name}</h1>
          <p className="text-muted-foreground">{client.diagnosis || "No diagnosis recorded"}</p>
        </div>
        <div className="flex gap-2">
          <Link href={`/notes/new?clientId=${client.id}`}>
            <Button size="sm">
              <Sparkles className="mr-2 h-4 w-4" />
              Generate Note
            </Button>
          </Link>
          <ClientActions clientId={client.id} />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Client Info</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {client.email && (
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>{client.email}</span>
              </div>
            )}
            {client.phone && (
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{client.phone}</span>
              </div>
            )}
            {client.date_of_birth && (
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span>{new Date(client.date_of_birth).toLocaleDateString()}</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-sm">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span>Added {new Date(client.created_at).toLocaleDateString()}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Note History</CardTitle>
            <CardDescription>{notes?.length || 0} notes for this client</CardDescription>
          </CardHeader>
          <CardContent>
            {notes && notes.length > 0 ? (
              <div className="space-y-3">
                {notes.map((note) => (
                  <Link key={note.id} href={`/notes/${note.id}`}>
                    <div className="flex items-center justify-between rounded-lg border p-4 hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-primary" />
                        <div>
                          <p className="font-medium">{note.note_type}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(note.created_at).toLocaleDateString()} at{" "}
                            {new Date(note.created_at).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                      <Badge variant={note.is_edited ? "secondary" : "outline"}>
                        {note.is_edited ? "Edited" : "Original"}
                      </Badge>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <FileText className="mx-auto h-10 w-10 text-muted-foreground/50" />
                <p className="mt-2 text-muted-foreground">No notes for this client yet.</p>
                <Link href={`/notes/new?clientId=${client.id}`}>
                  <Button size="sm" className="mt-3">
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate First Note
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}