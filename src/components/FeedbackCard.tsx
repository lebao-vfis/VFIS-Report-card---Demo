import React from 'react';

interface FeedbackCardProps {
  subject: string;
  t1: string;
  t2: string;
  end: string;
  extra?: string;
  comment: string;
  key?: number | string;
}

export default function FeedbackCard({ subject, t1, t2, end, extra, comment }: FeedbackCardProps) {
  return (
    <div className="mb-6 break-inside-avoid">
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-stretch border-b border-slate-100 bg-white">
          <div className="flex-grow p-4 flex flex-col justify-center">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide">{subject}</h3>
            {extra && <div className="text-[10px] font-bold text-blue-500 uppercase tracking-widest mt-1">{extra}</div>}
          </div>
          <div className="flex shrink-0">
            <div className="w-16 bg-amber-50/30 border-l border-slate-100 flex flex-col items-center justify-center p-2">
              <div className="text-[8px] font-bold text-amber-500/70 uppercase tracking-widest mb-1">Term 1</div>
              <div className="text-sm font-bold text-amber-600 text-center whitespace-pre-line leading-tight">{t1 || '-'}</div>
            </div>
            <div className="w-16 bg-blue-50/30 border-l border-slate-100 flex flex-col items-center justify-center p-2">
              <div className="text-[8px] font-bold text-blue-500/70 uppercase tracking-widest mb-1">Term 2</div>
              <div className="text-sm font-bold text-blue-600 text-center whitespace-pre-line leading-tight">{t2 || '-'}</div>
            </div>
            <div className="w-20 bg-emerald-50/30 border-l border-slate-100 flex flex-col items-center justify-center p-2">
              <div className="text-[8px] font-bold text-emerald-500/70 uppercase tracking-widest mb-1">End Year</div>
              <div className="text-sm font-bold text-emerald-600 text-center whitespace-pre-line leading-tight">{end || '-'}</div>
            </div>
          </div>
        </div>
        {/* Comment */}
        <div className="p-5 bg-slate-50/50 flex-grow">
          <p className="text-[11px] text-slate-600 leading-relaxed whitespace-pre-line">{comment}</p>
        </div>
      </div>
    </div>
  );
}
