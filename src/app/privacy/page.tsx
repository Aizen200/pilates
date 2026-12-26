import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Privacy Policy | ${site.name}`,
  description: `How ${site.name} collects, uses and protects your personal and health information.`,
};

const policy =
  "We collect your name, email, profile details, health-related information such as fitness level, injuries, and workout progress, along with device and usage data to personalize your Pilates plans, track your progress, and improve the app. Your health data is never sold and is only shared with trusted service providers like payment processors, analytics, and cloud hosting for app functionality. You can access, correct or delete your data anytime by contacting us. Deleting your account will permanently erase all your stored information. It may take up to 30 days for the changes to reflect across our systems.";

export default function PrivacyPage() {
  const tel = `tel:${site.phone.replace(/\s/g, "")}`;
  return (
    <main className="px-4 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-2xl">
        <Link href="/" className="text-sm font-medium text-muted underline-offset-2 hover:text-ink hover:underline">
          ← Back to {site.name}
        </Link>
        <h1 className="mt-8 font-display text-[36px] font-medium leading-[1.05] tracking-tight sm:text-[48px]">
          Privacy policy
        </h1>

        <p className="mt-10 leading-relaxed text-muted">{policy}</p>

        <p className="mt-12 border-t border-line pt-6 leading-relaxed text-muted">
          Questions about your data? Call or WhatsApp us on{" "}
          <a href={tel} className="font-medium text-ink underline underline-offset-2">
            {site.phone}
          </a>
          .
        </p>
      </div>
    </main>
  );
}
