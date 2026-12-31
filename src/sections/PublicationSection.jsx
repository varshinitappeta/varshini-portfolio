import { useState } from 'react';
import { BookOpen, Calendar, Hash, Copy, Check, FileText } from 'lucide-react';
import { PUBLICATION } from '../data/portfolio';

export default function PublicationSection() {
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = async (text, field) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback for restricted clipboard contexts
      setCopiedField(null);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col justify-center">
      {/* Header */}
      <div className="reveal-1 text-center mb-6 sm:mb-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-lavender px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-plum border border-plum/10">
          07 • Paper Publication
        </span>
        <h2 className="mt-2.5 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-plum">
          Research &amp; Seminar Paper
        </h2>
      </div>

      {/* Scholarly Folio Card */}
      <article className="reveal-2 relative overflow-hidden rounded-[2rem] surface-glass shadow-[var(--shadow-float)]">
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Decorative Journal Spine / Left Column */}
          <div className="relative md:col-span-4 bg-gradient-to-br from-plum via-[#532b74] to-[#3a1b54] p-6 sm:p-8 text-cream flex flex-col justify-between overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-lilac/15"
            />
            <div
              aria-hidden="true"
              className="absolute -left-10 -bottom-10 h-36 w-36 rounded-full bg-butter/15"
            />

            <div className="relative z-10">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-butter text-plum shadow-sm">
                <BookOpen className="h-6 w-6" />
              </div>
              <p className="mt-5 font-mono text-[11px] uppercase tracking-widest text-butter">
                National Seminar Proceedings
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-white">
                Peer-Presented Paper
              </h3>
            </div>

            <div className="relative z-10 mt-8 pt-5 border-t border-white/15 space-y-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-lilac/80">
                  Author
                </p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  {PUBLICATION.author}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-lilac/80">
                  ISBN
                </p>
                <p className="mt-0.5 inline-flex items-center gap-1.5 rounded-lg bg-butter/95 px-2.5 py-1 font-mono text-xs font-bold text-plum">
                  {PUBLICATION.isbn}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Full Publication Details */}
          <div className="md:col-span-8 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-gradient-to-br from-white/95 to-cream/90">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender px-3 py-1 text-xs font-semibold text-plum border border-plum/10">
                <FileText className="h-3.5 w-3.5" />
                {PUBLICATION.eventType}
              </span>

              <h3 className="mt-4 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-plum leading-[1.15]">
                {PUBLICATION.title}
              </h3>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-plum-soft">
                Presented at the Two-Day National Seminar on{' '}
                <strong className="font-semibold text-plum">
                  “{PUBLICATION.seminarTitle}”
                </strong>
                .
              </p>

              {/* Metadata Pills */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-2xl bg-lavender/65 border border-plum/10 p-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-plum-muted">
                    <Calendar className="h-3.5 w-3.5 text-plum" />
                    <span>Presentation Dates</span>
                  </div>
                  <p className="mt-1 font-mono text-sm font-semibold text-plum">
                    {PUBLICATION.date}
                  </p>
                </div>

                <div className="rounded-2xl bg-butter/60 border border-plum/10 p-4 flex items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-plum-muted">
                      <Hash className="h-3.5 w-3.5 text-plum" />
                      <span>ISBN Number</span>
                    </div>
                    <p className="mt-1 font-mono text-sm font-semibold text-plum">
                      {PUBLICATION.isbn}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PUBLICATION.isbn, 'isbn')}
                    aria-label="Copy ISBN"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/90 text-plum border border-plum/10 hover:bg-plum hover:text-butter transition"
                  >
                    {copiedField === 'isbn' ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Citation Preview */}
              <div className="mt-5 rounded-2xl bg-cream border border-plum/10 p-4">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-plum-muted">
                    Suggested Citation
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(PUBLICATION.citation, 'citation')}
                    className="inline-flex items-center gap-1 rounded-full bg-lavender px-2.5 py-1 text-[11px] font-semibold text-plum hover:bg-butter transition"
                  >
                    {copiedField === 'citation' ? (
                      <>
                        <Check className="h-3 w-3" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy Citation</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="font-mono text-[11px] leading-relaxed text-plum-soft">
                  {PUBLICATION.citation}
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
