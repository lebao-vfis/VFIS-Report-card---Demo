import React from 'react';
import { PageContainer } from './PageContainer';
import { studentInfo, performanceSummary } from '../data';
import RadarChart from './RadarChart';

export default function Page1() {
  return (
    <PageContainer>
      {/* Top Area */}
      <div className="mb-4">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-4">
          <div className="text-6xl font-black text-[#0055A5] tracking-tighter">VFIS</div>
          <div className="text-[10px] font-bold text-[#0055A5] leading-tight border-l-2 border-[#0055A5] pl-2">
            Vietnam<br/>Finland<br/>International<br/>School
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-lg font-bold text-black uppercase">REPORT CARD - END OF SCHOOL YEAR</h1>
          <h2 className="text-lg font-bold text-black uppercase">INTERNATIONAL PROGRAMME</h2>
        </div>
      </div>

      {/* Student Info & Photo */}
      <div className="flex justify-between items-start mb-8">
        <div className="grid grid-cols-[120px_1fr] gap-y-1 text-[13px] text-black">
          <div>Student Name</div>
          <div>{studentInfo.name}</div>
          
          <div>Grade - Class</div>
          <div>{studentInfo.gradeClass}</div>
          
          <div>Date of Birth</div>
          <div>{studentInfo.dob}</div>
          
          <div>Student ID</div>
          <div>{studentInfo.studentId}</div>
          
          <div>School Year</div>
          <div>{studentInfo.schoolYear}</div>
        </div>
        
        <div className="w-[110px] h-[140px] bg-slate-200 border border-slate-300 rounded-md flex items-center justify-center overflow-hidden">
           <div className="w-full h-full bg-slate-300 flex items-center justify-center text-slate-500 text-xs text-center p-2">
             Student<br/>Photo
           </div>
        </div>
      </div>

      {/* Competencies Profile */}
      <div className="mb-6">
        <h3 className="text-[13px] font-bold text-black uppercase mb-2">TRANSVERSAL COMPETENCIES PROFILE</h3>
        <div className="flex items-end gap-8">
          <div className="w-[350px] ml-8">
            <RadarChart />
          </div>
          <div className="w-14 h-14 bg-white border border-gray-200 shadow-sm flex items-center justify-center p-1 rounded-md mb-8">
            <div className="w-full h-full bg-[#1e3a8a] relative flex items-center justify-center">
              <div className="absolute w-full h-1.5 bg-white"></div>
              <div className="absolute h-full w-1.5 bg-white"></div>
              <div className="absolute top-1 left-1 w-2 h-2 bg-white"></div>
              <div className="absolute bottom-1 right-1 w-2 h-2 bg-white"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Academic Performance Summary */}
      <div>
        <h3 className="text-[13px] font-bold text-black uppercase mb-2">ACADEMIC PERFORMANCE SUMMARY</h3>
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
          <table className="w-full text-left border-collapse text-[13px] text-slate-800">
            <thead>
              <tr className="bg-slate-50">
                <th className="border border-slate-200 p-2 font-bold text-center w-10">TT</th>
                <th className="border border-slate-200 p-2 font-bold">Subject name</th>
                <th className="border border-slate-200 p-2 font-bold text-center w-24">Term 1</th>
                <th className="border border-slate-200 p-2 font-bold text-center w-24">Term 2</th>
                <th className="border border-slate-200 p-2 font-bold text-center w-24">End-of-<br/>Year</th>
              </tr>
            </thead>
            <tbody>
              {performanceSummary.map((row, i) => (
                <tr key={i}>
                  <td className="border border-slate-200 p-2 text-center">{row.tt}</td>
                  <td className="border border-slate-200 p-2">{row.subject}</td>
                  <td className={`border border-slate-200 p-2 text-center whitespace-pre-line ${row.t1 === '' ? 'bg-slate-100' : ''}`}>{row.t1}</td>
                  <td className={`border border-slate-200 p-2 text-center whitespace-pre-line ${row.t2 === '' ? 'bg-slate-100' : ''}`}>{row.t2}</td>
                  <td className="border border-slate-200 p-2 text-center whitespace-pre-line">{row.end}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PageContainer>
  );
}
