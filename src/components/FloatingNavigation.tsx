import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks, profile } from '@/data/content';
import { scrollToId } from '@/lib/scroll';

type Props = {
  activeId: string;
};

export function FloatingNavigation({ activeId }: Props) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [activeId]);

  const scrollTo = (id: string) => {
    scrollToId(id);
    setOpen(false);
  };

  return (
    <>
      <div className="fixed left-4 top-4 z-[70] flex items-center justify-between gap-3 md:hidden">
        <button
          type="button"
          onClick={() => scrollTo('home')}
          className="flex items-center gap-2 rounded-[16px] border border-[var(--color-line)] bg-[var(--color-cream)] px-3 py-2 shadow-[var(--shadow-panel)]"
        >
          <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-[var(--color-ink)] text-[13px] font-bold text-white">
            {profile.shortName}
          </span>
          <span className="text-[14px] font-bold tracking-[-0.02em]">{profile.name.split(' ')[0]}</span>
        </button>
        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
          className="grid h-11 w-11 place-items-center rounded-[14px] border border-[var(--color-line)] bg-[var(--color-cream)] shadow-[var(--shadow-panel)]"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <header
        className={`fixed left-5 top-5 z-[60] flex max-h-[calc(100dvh-40px)] w-[262px] flex-col gap-3 font-sans transition-transform duration-300 ease-[var(--ease-ui)] max-md:left-4 max-md:right-4 max-md:w-auto ${
          open ? 'max-md:translate-y-0 max-md:opacity-100' : 'max-md:pointer-events-none max-md:-translate-y-3 max-md:opacity-0'
        } md:pointer-events-auto md:translate-y-0 md:opacity-100`}
        style={{ top: open ? '4.75rem' : undefined }}
      >
        <div className="flex min-h-0 flex-col rounded-[22px] border border-[var(--color-line)] bg-[var(--color-cream)] p-3 shadow-[var(--shadow-panel)]">
          <button
            type="button"
            onClick={() => scrollTo('home')}
            className="flex min-h-[36px] shrink-0 items-center gap-2.5 rounded-[10px] pl-2 pt-0.5 text-left"
          >
            <span className="grid h-8 w-8 place-items-center rounded-[9px] bg-[var(--color-ink)] text-[13px] font-bold text-white">
              {profile.shortName}
            </span>
            <span>
              <span className="block text-[15px] font-bold leading-tight tracking-[-0.02em]">
                {profile.name}
              </span>
              <span className="block text-[11px] font-medium text-[var(--color-ink-3)]">
                {profile.title}
              </span>
            </span>
          </button>

          <nav aria-label="Primary" className="mt-3 flex min-h-0 flex-col gap-1 overflow-y-auto pt-3 border-t border-[var(--color-line)]">
            {navLinks.map((link) => {
              const active = activeId === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  aria-current={active ? 'location' : undefined}
                  className={`flex h-[42px] shrink-0 items-center rounded-[12px] px-3.5 text-[13px] font-medium transition-colors duration-150 ${
                    active
                      ? 'bg-[var(--color-fill)] font-semibold text-[var(--color-ink)]'
                      : 'text-[var(--color-ink-2)] hover:bg-black/[0.04] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>
        </div>

        <button
          type="button"
          onClick={() => scrollTo('contact')}
          className="flex h-[42px] items-center justify-center rounded-[12px] bg-[var(--color-ink)] text-[13px] font-semibold text-white shadow-[var(--shadow-panel)] ring-1 ring-black/10 transition-colors duration-200 hover:-translate-y-px hover:bg-[#1e1e1e] group-data-[theme=contact]/theme:bg-[var(--color-cream)] group-data-[theme=contact]/theme:text-[var(--color-ink)] group-data-[theme=contact]/theme:hover:bg-white"
        >
          Let&apos;s Talk →
        </button>

        <div className="flex items-center justify-between rounded-[12px] bg-[var(--color-cream)]/90 px-3 py-2 text-[11.5px] text-[var(--color-ink-3)] shadow-[var(--shadow-panel)] max-md:hidden">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-[var(--color-ink)]">
            LinkedIn ↗
          </a>
          <a href={profile.website} target="_blank" rel="noreferrer" className="hover:text-[var(--color-ink)]">
            dalai.in ↗
          </a>
          <a href={`mailto:${profile.email}`} className="hover:text-[var(--color-ink)]">
            Email
          </a>
        </div>
      </header>

      {open ? (
        <button
          type="button"
          aria-label="Close menu overlay"
          className="fixed inset-0 z-[55] bg-black/20 backdrop-blur-[2px] md:hidden"
          onClick={() => setOpen(false)}
        />
      ) : null}
    </>
  );
}
