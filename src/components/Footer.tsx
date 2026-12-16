import { profile } from '@/data/content';

export function Footer() {
  return (
    <footer className="border-t border-black/10 bg-[var(--color-canvas)] px-6 py-8 text-[var(--color-ink)] md:pl-[320px] md:pr-16">
      <div className="mx-auto flex w-full max-w-[980px] flex-col gap-3 text-[13px] text-[var(--color-ink-3)] sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>Built with intent — not a template.</p>
      </div>
    </footer>
  );
}
