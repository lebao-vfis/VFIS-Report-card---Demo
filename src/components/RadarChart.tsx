import React from 'react';

export default function RadarChart() {
  const size = 250;
  const center = size / 2;
  const radius = 80;
  const sides = 7;

  const getPoints = (scale: number) => {
    const points = [];
    for (let i = 0; i < sides; i++) {
      const angle = (Math.PI * 2 * i) / sides - Math.PI / 2;
      const x = center + radius * scale * Math.cos(angle);
      const y = center + radius * scale * Math.sin(angle);
      points.push(`${x},${y}`);
    }
    return points.join(' ');
  };

  const dataScales = [0.8, 0.9, 0.7, 0.85, 0.95, 0.6, 0.75];
  const dataPoints = dataScales.map((scale, i) => {
    const angle = (Math.PI * 2 * i) / sides - Math.PI / 2;
    const x = center + radius * scale * Math.cos(angle);
    const y = center + radius * scale * Math.sin(angle);
    return `${x},${y}`;
  }).join(' ');

  const labels = [
    "Thinking &\nLearning to\nlearn",
    "Cultural\n\nCompetence,\nInteraction\n&\nSelf-Expression",
    "Self-Care &\nManaging\nDaily Life",
    "Multiliteracy",
    "ICT\nCompetence",
    "Working Life\nSkills &\nEntrepreneurship",
    "Participation\nIn\nSustainable\nDevelopment"
  ];

  return (
    <div className="relative w-full max-w-[350px] aspect-square">
      <svg viewBox="0 0 250 250" className="w-full h-full overflow-visible" xmlns="http://www.w3.org/2000/svg">
        {/* Background webs */}
        {[0.2, 0.4, 0.6, 0.8, 1].map((scale, i) => (
          <polygon key={i} points={getPoints(scale)} fill="none" stroke="#ccc" strokeWidth="1" />
        ))}
        {/* Axes */}
        {Array.from({ length: sides }).map((_, i) => {
          const angle = (Math.PI * 2 * i) / sides - Math.PI / 2;
          const x = center + radius * Math.cos(angle);
          const y = center + radius * Math.sin(angle);
          return <line key={i} x1={center} y1={center} x2={x} y2={y} stroke="#ccc" strokeWidth="1" />;
        })}
        {/* Data polygon */}
        <polygon points={dataPoints} fill="rgba(100, 149, 237, 0.4)" stroke="#4169E1" strokeWidth="2" />
        
        {/* Labels */}
        {labels.map((label, i) => {
          const angle = (Math.PI * 2 * i) / sides - Math.PI / 2;
          const labelRadius = radius + 25;
          const x = center + labelRadius * Math.cos(angle);
          const y = center + labelRadius * Math.sin(angle);
          
          let textAnchor = "middle";
          if (Math.cos(angle) > 0.1) textAnchor = "start";
          else if (Math.cos(angle) < -0.1) textAnchor = "end";

          const lines = label.split('\n');

          return (
            <text key={i} x={x} y={y} textAnchor={textAnchor} dominantBaseline="middle" className="text-[6px] font-sans fill-black">
              {lines.map((line, j) => (
                <tspan key={j} x={x} dy={j === 0 ? (lines.length === 1 ? 0 : - (lines.length - 1) * 3) : 7}>{line}</tspan>
              ))}
            </text>
          );
        })}
      </svg>
    </div>
  );
}
