import React from 'react';
import { PageContainer, Footer } from './PageContainer';
import FeedbackCard from './FeedbackCard';
import { detailedFeedback } from '../data';

export default function Page4() {
  const subjects = detailedFeedback.slice(10, 16); // Home economics to Vietnamese studies

  return (
    <PageContainer>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-6 h-1 bg-blue-600 rounded-full"></div>
        <h2 className="text-[10px] font-bold text-slate-800 uppercase tracking-widest">Detailed Subject Academic Feedback (Cont.)</h2>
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
