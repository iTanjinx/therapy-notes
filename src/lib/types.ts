export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  practice_name: string | null;
  license_number: string | null;
  specialty: string | null;
  phone: string | null;
  stripe_customer_id: string | null;
  subscription_status: "active" | "trialing" | "canceled" | "past_due" | "inactive";
  subscription_id: string | null;
  trial_ends_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Client {
  id: string;
  user_id: string;
  full_name: string;
  email: string | null;
  phone: string | null;
  date_of_birth: string | null;
  diagnosis: string | null;
  notes_count?: number;
  created_at: string;
  updated_at: string;
}

export interface Note {
  id: string;
  user_id: string;
  client_id: string | null;
  client_name: string | null;
  note_type: "SOAP" | "DAP" | "Progress Note" | "Treatment Plan";
  session_highlights: string;
  generated_content: string;
  is_edited: boolean;
  edited_content: string | null;
  created_at: string;
  updated_at: string;
  clients?: Client;
}
