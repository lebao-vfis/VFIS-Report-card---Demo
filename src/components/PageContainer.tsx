import React from 'react';

export const Footer = () => (
  <div className="mt-auto pt-6 border-t border-slate-200">
    <div className="text-[9px] text-slate-400 leading-relaxed">
      <p><strong className="font-semibold text-slate-500">Grading (verbal scale):</strong> Needs Improvement, Fair, Good, Very Good.</p>
      <p><strong className="font-semibold text-slate-500">Grading (numerical scale):</strong> Fail (1–4), Adequate (5), Moderate (6), Satisfactory (7), Good (8), Very Good (9), Excellent (10).</p>
      <p><strong className="font-semibold text-slate-500">Conduct (verbal scale):</strong> Not Acceptable, Not Achieving, Needs Improvement, Fair, Good, Very Good, Excellent.</p>
    </div>
  </div>
);

export const PageContainer = ({ children }: { children: React.ReactNode }) => (
  <div className="page-container w-full max-w-[210mm] min-h-[297mm] bg-white shadow-xl mx-auto p-12 flex flex-col relative rounded-sm">
    <div className="flex-grow flex flex-col">
      {children}
    </div>
  </div>
);
