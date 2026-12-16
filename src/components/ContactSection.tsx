import { useState, type FormEvent, type ReactNode } from 'react';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { profile } from '@/data/content';


const topics = [
  'Consulting / Advisory',
  'University / Institution',
  'Investor / PE Firm',
  'Corporate / CXO',
  'Partnership / Collaboration',
];

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [role, setRole] = useState('');
  const [subject, setSubject] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');
  const [successEmail, setSuccessEmail] = useState('');

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setStatus('loading');

    try {
      const res = await fetch('/api/meeting-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, mobile, role, subject }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Something went wrong.');
      }
      setSuccessEmail(email);
      setStatus('success');
      setName('');
      setEmail('');
      setMobile('');
      setRole('');
      setSubject('');
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Server error. Please try again.');
    }
  };

  return (
    <div className="relative min-h-full px-6 py-20 md:pl-[320px] md:pr-16 md:py-24">
      <div className="mx-auto grid w-full max-w-[980px] gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="label-meta mb-5 opacity-60">Contact</p>
          <h2 className="display-section mb-6 max-w-[12ch] text-balance">
            Have an interesting idea? Let&apos;s build it.
          </h2>
          <p className="body-lead mb-10 max-w-[36ch] opacity-70">
            Consulting, partnerships, academic collaboration or a straight 1:1 — reach out directly.
          </p>

          <div className="flex flex-col gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-3 text-[clamp(1.1rem,2vw,1.35rem)] font-semibold tracking-[-0.02em] transition-opacity hover:opacity-80"
            >
              <Mail size={18} className="opacity-60" />
              {profile.email}
              <ArrowUpRight size={16} className="opacity-0 transition-opacity group-hover:opacity-70" />
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, '')}`}
              className="group inline-flex items-center gap-3 text-[clamp(1.1rem,2vw,1.35rem)] font-semibold tracking-[-0.02em] transition-opacity hover:opacity-80"
            >
              <Phone size={18} className="opacity-60" />
              {profile.phone}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 text-[clamp(1.1rem,2vw,1.35rem)] font-semibold tracking-[-0.02em] transition-opacity hover:opacity-80"
            >
              <span className="grid h-[18px] w-[18px] place-items-center rounded-[4px] bg-white/20 text-[10px] font-bold opacity-80">
                in
              </span>
              LinkedIn
              <ArrowUpRight size={16} className="opacity-0 transition-opacity group-hover:opacity-70" />
            </a>
          </div>
        </div>

        <div className="rounded-[24px] bg-white/[0.08] p-6 backdrop-blur-sm md:p-8">
          {status === 'success' ? (
            <div className="py-10 text-center">
              <p className="mb-3 text-[2rem] font-bold tracking-[-0.04em]">Request sent</p>
              <p className="opacity-70">
                Biswanath will reply to <strong>{successEmail}</strong> within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full name *">
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="field-input"
                    placeholder="Your name"
                  />
                </Field>
                <Field label="Email *">
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="field-input"
                    placeholder="you@company.com"
                  />
                </Field>
              </div>
              <Field label="Mobile *">
                <input
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="field-input"
                  placeholder="+91 98765 43210"
                />
              </Field>
              <div>
                <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.08em] opacity-55">
                  Topic
                </p>
                <div className="flex flex-wrap gap-2">
                  {topics.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setRole(topic)}
                      className={`rounded-full px-3 py-1.5 text-[12.5px] font-semibold transition-colors ${
                        role === topic
                          ? 'bg-[var(--color-yellow)] text-[#171717]'
                          : 'bg-white/10 hover:bg-white/16'
                      }`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
              </div>
              <Field label="Message *">
                <textarea
                  required
                  rows={3}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="field-input resize-y"
                  placeholder="Briefly describe what you'd like to discuss..."
                />
              </Field>
              {error ? (
                <p className="rounded-[10px] bg-red-500/15 px-3 py-2 text-[13px] text-red-200">
                  {error}
                </p>
              ) : null}
              <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[var(--color-yellow)] text-[14px] font-bold text-[#171717] transition-transform duration-200 hover:-translate-y-0.5 disabled:opacity-60"
              >
                {status === 'loading' ? 'Sending…' : 'Request a 1:1 Meeting'}
              </button>
            </form>
          )}
        </div>
      </div>

      <style>{`
        .field-input {
          width: 100%;
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.14);
          background: rgba(255,255,255,0.06);
          color: inherit;
          padding: 0.85rem 0.95rem;
          font-size: 14px;
          outline: none;
        }
        .field-input:focus {
          border-color: rgba(255,212,90,0.55);
        }
        .field-input::placeholder {
          color: rgba(251,250,249,0.35);
        }
      `}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.08em] opacity-55">
        {label}
      </span>
      {children}
    </label>
  );
}
