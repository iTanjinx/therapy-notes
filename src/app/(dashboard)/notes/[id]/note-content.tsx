"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Copy, Edit2, Save, X, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface NoteContentProps {
  noteId: string;
  initialContent: string;
  isEdited: boolean;
}

export default function NoteContent({ noteId, initialContent }: NoteContentProps) {
  const [content, setContent] = useState(initialContent);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const supabase = createClient();

  const handleSave = async () => {
    setSaving(true);
    const { error } = await supabase
      .from("notes")
      .update({
        edited_content: content,
        is_edited: true,
      })
      .eq("id", noteId);

    if (error) {
      toast.error("Failed to save changes");
    } else {
      toast.success("Note saved successfully");
      setEditing(false);
    }
    setSaving(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    toast.success("Note copied to clipboard");
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">Generated Note</CardTitle>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleCopy}>
            <Copy className="mr-2 h-4 w-4" />
            Copy
          </Button>
          {editing ? (
            <>
              <Button variant="outline" size="sm" onClick={() => { setEditing(false); setContent(initialContent); }}>
                <X className="mr-2 h-4 w-4" />
                Cancel
              </Button>
              <Button size="sm" onClick={handleSave} disabled={saving}>
                {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                Save
              </Button>
            </>
          ) : (
            <Button variant="outline" size="sm" onClick={() => setEditing(true)}>
              <Edit2 className="mr-2 h-4 w-4" />
              Edit
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {editing ? (
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="min-h-96 font-mono text-sm"
          />
        ) : (
          <div className="prose prose-sm max-w-none whitespace-pre-wrap">{content}</div>
        )}
      </CardContent>
    </Card>
  );
}
