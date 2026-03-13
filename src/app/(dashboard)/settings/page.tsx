"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Loader2, CreditCard, Save } from "lucide-react";
import { toast } from "sonner";

interface ProfileData {
  full_name: string;
  practice_name: string;
  license_number: string;
  specialty: string;
  phone: string;
  subscription_status: string;
  trial_ends_at: string | null;
}

export default function SettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [billingLoading, setBillingLoading] = useState(false);
  const [profile, setProfile] = useState<ProfileData>({
    full_name: "",
    practice_name: "",
    license_number: "",
    specialty: "",
    phone: "",
    subscription_status: "inactive",
    trial_ends_at: null,
  });
  const supabase = createClient();

  useEffect(() => {
    const fetchProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (data) {
        setProfile({
          full_name: data.full_name || "",
          practice_name: data.practice_name || "",
          license_number: data.license_number || "",
          specialty: data.specialty || "",
          phone: data.phone || "",
          subscription_status: data.subscription_status || "inactive",
          trial_ends_at: data.trial_ends_at,
        });
      }
      setLoading(false);
    };
    fetchProfile();
  }, [supabase]);

  const handleSave = async () => {
    setSaving(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: profile.full_name,
        practice_name: profile.practice_name,
        license_number: profile.license_number,
        specialty: profile.specialty,
        phone: profile.phone,
      })
      .eq("id", user.id);

    if (error) {
      toast.error("Failed to save profile");
    } else {
      toast.success("Profile updated successfully");
    }
    setSaving(false);
  };

  const handleManageBilling = async () => {
    setBillingLoading(true);
    try {
      const response = await fetch("/api/billing/portal", {
        method: "POST",
      });
      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        toast.error("Failed to open billing portal");
      }
    } catch {
      toast.error("Failed to open billing portal");
    }
    setBillingLoading(false);
  };

  const handleSubscribe = async () => {
    setBillingLoading(true);
    try {
      const response = await fetch("/api/billing/checkout", {
        method: "POST",
      });
      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        toast.error("Failed to create checkout session");
      }
    } catch {
      toast.error("Failed to create checkout session");
    }
    setBillingLoading(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  const isSubscribed = profile.subscription_status === "active" || profile.subscription_status === "trialing";

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your profile and subscription</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Profile Information</CardTitle>
          <CardDescription>Update your personal and practice details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="full_name">Full Name</Label>
              <Input
                id="full_name"
                value={profile.full_name}
                onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
                placeholder="Dr. Jane Smith"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="practice_name">Practice Name</Label>
              <Input
                id="practice_name"
                value={profile.practice_name}
                onChange={(e) => setProfile({ ...profile, practice_name: e.target.value })}
                placeholder="Smith Therapy Associates"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="license_number">License Number</Label>
              <Input
                id="license_number"
                value={profile.license_number}
                onChange={(e) => setProfile({ ...profile, license_number: e.target.value })}
                placeholder="LPC-12345"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="specialty">Specialty</Label>
              <Input
                id="specialty"
                value={profile.specialty}
                onChange={(e) => setProfile({ ...profile, specialty: e.target.value })}
                placeholder="Cognitive Behavioral Therapy"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              type="tel"
              value={profile.phone}
              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              placeholder="(555) 123-4567"
            />
          </div>
          <Button onClick={handleSave} disabled={saving}>
            {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
            Save Changes
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Subscription</CardTitle>
          <CardDescription>Manage your billing and subscription</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Current Plan</p>
              <p className="text-sm text-muted-foreground">
                {isSubscribed ? "Pro Plan - $49/month" : "No active subscription"}
              </p>
            </div>
            <Badge variant={isSubscribed ? "default" : "secondary"}>
              {profile.subscription_status === "active" ? "Active" :
               profile.subscription_status === "trialing" ? "Trial" :
               profile.subscription_status === "canceled" ? "Canceled" :
               profile.subscription_status === "past_due" ? "Past Due" : "Inactive"}
            </Badge>
          </div>

          {profile.subscription_status === "trialing" && profile.trial_ends_at && (
            <p className="text-sm text-muted-foreground">
              Trial ends on {new Date(profile.trial_ends_at).toLocaleDateString()}
            </p>
          )}

          <Separator />

          {isSubscribed ? (
            <Button variant="outline" onClick={handleManageBilling} disabled={billingLoading}>
              {billingLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <CreditCard className="mr-2 h-4 w-4" />}
              Manage Billing
            </Button>
          ) : (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                Subscribe to the Pro plan to unlock AI note generation and all features.
              </p>
              <Button onClick={handleSubscribe} disabled={billingLoading}>
                {billingLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <CreditCard className="mr-2 h-4 w-4" />}
                Subscribe - $49/month
              </Button>
              <p className="text-xs text-muted-foreground">Includes a 7-day free trial</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}