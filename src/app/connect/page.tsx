import type { Metadata } from "next";
import { ConnectPageClient } from "@/components/ConnectPageClient";

export const metadata: Metadata = {
  title: "Connect — Zeeshan Arshad",
  description:
    "Connect with Zeeshan Arshad — Technical Project Manager. Download my resume, reach via email, LinkedIn, or WhatsApp.",
};

export default function ConnectPage() {
  return <ConnectPageClient />;
}
