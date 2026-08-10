import type { Metadata } from "next";
import { ProfilePage } from "@/features/account/components/profile-page";

export const metadata: Metadata = {
  title: "Profile",
  description: "Edit your ÉPURE profile details.",
};

export default function ProfileRoutePage() {
  return <ProfilePage />;
}