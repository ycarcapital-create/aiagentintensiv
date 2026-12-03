import Link from "next/link";
import { Header } from "@/components/landing/Header";
import { content } from "@/content";

export const metadata = {
  title: `${content.legalPages.privacyTitle} | ASIMO`,
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <Link href="/" className="text-sm text-cyan-200">
          {content.legalPages.back}
        </Link>
        <h1 className="font-display mt-6 text-3xl text-white sm:text-4xl">{content.legalPages.privacyTitle}</h1>
        <p className="mt-6 text-base leading-7 text-slate-300">{content.legalPages.privacyBody}</p>
        <p className="mt-4 text-sm text-slate-400">{content.footer.organizer}</p>
      </main>
    </div>
  );
}
