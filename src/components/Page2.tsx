import React from 'react';
import { PageContainer, Footer } from './PageContainer';
import FeedbackCard from './FeedbackCard';
import { detailedFeedback } from '../data';

export default function Page2() {
  const subjects = detailedFeedback.slice(0, 5); // English to Physics

  return (
    <PageContainer>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-6 h-1 bg-blue-600 rounded-full"></div>
        <h2 className="text-[10px] font-bold text-slate-800 uppercase tracking-widest">Homeroom Teacher's Comment</h2>
      </div>
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 mb-8 bg-blue-50/30">
        <p className="text-xs text-slate-700 leading-relaxed">
          Your strong work ethic, open-minded approach to learning, and genuine enthusiasm are truly appreciated. You consistently approach your academic tasks with commendable responsibility and maturity. Your inherent kindness and positive outlook foster a genuinely supportive environment for all peers.
        </p>
      </div>

      <div className="flex items-center gap-3 mb-6">
        <div className="w-6 h-1 bg-blue-600 rounded-full"></div>
        <h2 className="text-[10px] font-bold text-slate-800 uppercase tracking-widest">Detailed Subject Academic Feedback</h2>
      </div>

      <div className="flex flex-col flex-grow">
        {subjects.map((fb, i) => (
          <FeedbackCard key={i} {...fb} />
        ))}
      </div>
      
      <Footer />
    </PageContainer>
  );
}
