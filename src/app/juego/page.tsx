import Link from "next/link";
import { PollisGame } from "@/components/PollisGame";

export default function JuegoPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
      <main className="space-y-4">
        <Link
          href="/"
          className="inline-flex rounded-xl border border-[color:var(--color-border)] bg-[color:var(--color-bg-secondary)] px-4 py-2 text-sm font-medium text-[color:var(--color-text-primary)] transition hover:-translate-y-0.5"
        >
          Volver al menu
        </Link>
        <PollisGame />
      </main>
    </div>
  );
}
