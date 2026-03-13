import { Profile } from "./types";

export function hasActiveSubscription(profile: Profile | null): boolean {
  if (!profile) return false;
  return (
    profile.subscription_status === "active" ||
    profile.subscription_status === "trialing"
  );
}

export function isTrialing(profile: Profile | null): boolean {
  if (!profile) return false;
  return profile.subscription_status === "trialing";
}

export function getTrialDaysRemaining(profile: Profile | null): number {
  if (!profile || !profile.trial_ends_at) return 0;
  const now = new Date();
  const trialEnd = new Date(profile.trial_ends_at);
  const diff = trialEnd.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}
