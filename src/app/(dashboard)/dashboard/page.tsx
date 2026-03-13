import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Users, Sparkles, Plus, Clock } from "lucide-react";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user!.id)
    .single();

  const { count: notesCount } = await supabase
    .from("notes")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user!.id);

  const { count: clientsCount } = await supabase
    .from("clients")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user!.id);

  const { data: recentNotes } = await supabase
    .from("notes")
    .select("*, clients(full_name)")
    .eq("user_id", user!.id)
    .order("created_at", { ascending: false })
    .limit(5);

  const isSubscribed = profile?.subscription_status === "active" || profile?.subscription_status === "trialing";

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {profile?.full_name || "Doctor"}!</p>
        </div>
        <div className="flex gap-3">
          <Link href="/clients/new">
            <Button variant="outline" size="sm">
              <Plus className="mr-2 h-4 w-4" />
              New Client
            </Button>
          </Link>
          <Link href="/notes/new">
            <Button size="sm">
              <Sparkles className="mr-2 h-4 w-4" />
              Generate Note
            </Button>
          </Link>
        </div>
      </div>

      {!isSubscribed && (
        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="flex items-center justify-between py-4">
            <div>
              <p className="font-medium text-amber-900">Upgrade to Pro</p>
              <p className="text-sm text-amber-700">Subscribe to unlock AI note generation and all features.</p>
            </div>
            <Link href="/settings">
              <Button size="sm" variant="outline" className="border-amber-300 text-amber-900 hover:bg-amber-100">
                Upgrade Now
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Notes</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{notesCount || 0}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Clients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{clientsCount || 0}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Subscription</CardTitle>
            <Sparkles className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <Badge variant={isSubscribed ? "default" : "secondary"}>
              {profile?.subscription_status === "active" ? "Active" :
               profile?.subscription_status === "trialing" ? "Trial" : "Inactive"}
            </Badge>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Notes</CardTitle>
          <CardDescription>Your latest generated clinical notes</CardDescription>
        </CardHeader>
        <CardContent>
          {recentNotes && recentNotes.length > 0 ? (
            <div className="space-y-4">
              {recentNotes.map((note) => (
                <Link key={note.id} href={`/notes/${note.id}`} className="block">
                  <div className="flex items-center justify-between rounded-lg border p-4 hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <FileText className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{note.note_type}</p>
                        <p className="text-sm text-muted-foreground">
                          {note.clients?.full_name || note.client_name || "No client"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      {new Date(note.created_at).toLocaleDateString()}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <FileText className="mx-auto h-12 w-12 text-muted-foreground/50" />
              <h3 className="mt-4 text-lg font-medium">No notes yet</h3>
              <p className="text-muted-foreground mt-1">Generate your first clinical note to get started.</p>
              <Link href="/notes/new">
                <Button className="mt-4" size="sm">
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate Note
                </Button>
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}