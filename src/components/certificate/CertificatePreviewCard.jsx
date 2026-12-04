import { useEffect, useState } from 'react';
import { formatCertificateDate, generateQrDataUrl } from '../../services/certificate/certificatePdf.js';

export function CertificatePreviewCard({
  learnerName,
  issueDate,
  topicsCompleted,
  totalTopics,
  solvedProblemsCount,
  repositoryUrl,
  isIssued,
}) {
  const [qrUrl, setQrUrl] = useState(null);

  useEffect(() => {
    let active = true;
    const clean = String(repositoryUrl || '').trim();
    if (!clean) {
      setQrUrl(null);
      return;
    }
    generateQrDataUrl(clean).then((dataUrl) => {
      if (active) setQrUrl(dataUrl);
    });
    return () => {
      active = false;
    };
  }, [repositoryUrl]);

  const displayDate = formatCertificateDate(issueDate);
  const displayName = String(learnerName || '').trim() || 'Your Full Name';
  const cleanRepo = String(repositoryUrl || '').trim();

  return (
    <div className="overflow-hidden rounded-xl border-2 border-neutral-900 bg-white p-3 text-neutral-950 shadow-sm sm:p-5">
      <div className="relative flex flex-col justify-between border border-amber-600/80 bg-white px-6 py-8 sm:px-12 sm:py-10">
        {/* Corner accents */}
        <span className="pointer-events-none absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-amber-500" />
        <span className="pointer-events-none absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-amber-500" />
        <span className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-amber-500" />
        <span className="pointer-events-none absolute right-0 bottom-0 h-4 w-4 border-r-2 border-b-2 border-amber-500" />

        <div className="text-center">
          <div className="text-xs font-bold tracking-[0.26em] text-amber-700">
            JS QUEST
          </div>
          <h3 className="mt-2 font-serif text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl">
            CERTIFICATE OF COMPLETION
          </h3>
          <div className="mx-auto mt-3 h-px w-32 bg-amber-500" />

          <p className="mt-6 text-sm text-neutral-600">
            This certifies that
          </p>

          <div className="mx-auto mt-2 max-w-xl border-b border-amber-500/60 pb-2 font-serif text-2xl font-bold text-neutral-950 sm:text-4xl">
            {displayName}
          </div>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-neutral-700">
            has successfully completed the structured curriculum for
          </p>

          <div className="mt-4">
            <div className="text-xl font-extrabold tracking-tight text-neutral-950 sm:text-2xl">
              JavaScript
            </div>
            <div className="mt-0.5 text-sm font-semibold text-amber-700 sm:text-base">
              Programming with Problem Solving
            </div>
          </div>

          <div className="mt-5 font-mono text-xs tabular-nums text-neutral-600">
            {topicsCompleted} / {totalTopics} Official Curriculum Topics · {solvedProblemsCount} Problems Solved
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-6 border-t border-neutral-200 pt-6 sm:flex-row sm:items-end">
          <div className="space-y-1 text-left">
            <div className="text-sm font-bold text-neutral-950">
              JS Quest Learning Platform
            </div>
            <div className="text-xs text-neutral-600">
              Created &amp; Curriculum Designed by HaSaN
            </div>
            <div className="pt-1 text-xs font-medium text-neutral-800">
              {isIssued ? `Issued on ${displayDate}` : `Preview · ${displayDate}`}
            </div>
          </div>

          {cleanRepo && qrUrl ? (
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-xs font-semibold text-neutral-900">
                  GitHub Repository
                </div>
                <div className="max-w-[200px] truncate font-mono text-[11px] text-neutral-600">
                  {cleanRepo.replace(/^https?:\/\//i, '')}
                </div>
              </div>
              <div className="border border-amber-600/80 bg-white p-1">
                <img
                  src={qrUrl}
                  alt={`QR code linking to ${cleanRepo}`}
                  className="h-16 w-16"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          ) : (
            <div className="text-xs text-neutral-500">
              Local-First Verified Record
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
