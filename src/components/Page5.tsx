import React from 'react';
import { PageContainer, Footer } from './PageContainer';

export default function Page5() {
  return (
    <PageContainer>
      <div className="flex-grow flex flex-col justify-center px-12">
        <div className="grid grid-cols-2 gap-24">
          <div className="flex flex-col">
            <div className="h-32 border-b border-slate-200 mb-4 relative">
              {/* Signature placeholder */}
              <div className="absolute bottom-2 left-0 w-full text-center opacity-20">
                <span className="font-['Brush_Script_MT',cursive] text-4xl">Ulla-Maija</span>
              </div>
            </div>
            <div className="text-sm font-bold text-slate-800">Myllyluoma Ulla-Maija</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Homeroom teacher</div>
            <div className="text-xs font-medium text-slate-500 mt-4">26/05/2025</div>
          </div>

          <div className="flex flex-col">
            <div className="h-32 border-b border-slate-200 mb-4 relative">
              {/* Signature placeholder */}
              <div className="absolute bottom-2 left-0 w-full text-center opacity-20">
                <span className="font-['Brush_Script_MT',cursive] text-4xl">Suvi Kristiina</span>
              </div>
            </div>
            <div className="text-sm font-bold text-slate-800">Miekk-Oja Suvi Kristiina</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Head of School</div>
          </div>
        </div>
      </div>
      
      <Footer />
    </PageContainer>
  );
}
