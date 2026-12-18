import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Privacy Policy | ${site.name}`,
  description: `How ${site.name} collects, uses and protects your personal and health information.`,
};

const sections = [
  {
    title: "Information we collect",
    body: "We collect your name, email, profile details, health-related information such as fitness level, injuries, and workout progress, along with device and usage data.",
  },
  {
    title: "How we use it",
    body: "We use this information to personalize your Pilates plans, track your progress, and improve the app.",
  },
  {
    title: "Who we share it with",
    body: "Your health data is never sold and is only shared with trusted service providers like payment processors, analytics, and cloud hosting for app functionality.",
  },
  {
    title: "Your rights and control",
    body: "You can access, correct, export, or delete your data anytime from Settings or by contacting us, and deleting your account will permanently remove your personal data within 30 days.",
  },
];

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

        <ol className="mt-10 grid gap-9">
          {sections.map((s, i) => (
            <li key={s.title}>
              <h2 className="font-display text-xl font-medium tracking-tight sm:text-2xl">
                {i + 1}. {s.title}
              </h2>
              <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </ol>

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
