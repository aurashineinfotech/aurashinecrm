import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site";
import LoginPageClient from "./LoginPageClient";

export const metadata: Metadata = {
  title: "Sign in to Your AuraShine CRM Account",
  description:
    "Log in to your AuraShine CRM salon, spa, or wellness workspace using your email, Login ID, or salon URL.",
  alternates: {
    canonical: `${SITE_URL}/login`,
  },
};

export default function LoginPage() {
  return <LoginPageClient />;
}
