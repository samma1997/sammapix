import type { Metadata } from "next";
import DashboardInvite from "@/components/dashboard/DashboardInvite";

export const metadata: Metadata = { title: "Invite a friend | SammaPix", robots: { index: false, follow: false } };

export default function InvitePage() {
  return <DashboardInvite />;
}
