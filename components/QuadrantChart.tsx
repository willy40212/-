import React, { useState } from 'react';
// Fix: Import Option from types.ts and COLORS from constants.tsx
import { COLORS } from '../constants';
import { Option } from '../types';

interface QuadrantChartProps {
  placements: Option[];
}

const QuadrantChart: React.FC<QuadrantChartProps> = ({ placements }) => {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  // Map score to SVG coordinates (0-100 score -> 10-190 svg coordinate)
  const mapCoord = (val: number) => 10 + (val / 100) * 180;

  // Determine color based on quadrant
  const getPointColor = (x: number, y: number) => {
    if (x >= 50 && y >= 50) return '#b91c1c'; // Top-Right (Most Dark/Urgent)
    if (x < 50 && y >= 50) return '#ea580c';  // Top-Left
    if (x >= 50 && y < 50) return '#facc15';  // Bottom-Right
    return '#86efac'; // Bottom-Left (Lightest)
  };

  return (
    <div className="w-full bg-white rounded-2xl shadow-sm p-4 mt-4 border border-gray-100">
      <h3 className="text-sm font-bold text-gray-600 mb-4 text-center">照顧困擾落點分佈圖</h3>
      <div className="relative aspect-square w-full max-w-[300px] mx-auto">
        <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
          {/* Background Quadrants */}
          <rect x="0" y="0" width="100" height="100" fill="#fee2e2" fillOpacity="0.4" />
          <rect x="100" y="0" width="100" height="100" fill="#ef4444" fillOpacity="0.1" />
          <rect x="0" y="100" width="100" height="100" fill="#fef9c3" fillOpacity="0.4" />
          <rect x="100" y="100" width="100" height="100" fill="#ecfccb" fillOpacity="0.4" />

          {/* Axes */}
          <line x1="0" y1="100" x2="200" y2="100" stroke="#ccc" strokeWidth="1" />
          <line x1="100" y1="0" x2="100" y2="200" stroke="#ccc" strokeWidth="1" />

          {/* Labels */}
          <text x="185" y="115" fontSize="8" fill="#999">困難度</text>
          <text x="105" y="10" fontSize="8" fill="#999">重要性</text>

          {/* Points */}
          {placements.map((p, idx) => {
            if (p.x <= 0) return null;
            const cx = mapCoord(p.x);
            const cy = 200 - mapCoord(p.y);
            const isActive = activeIdx === idx;

            return (
              <g 
                key={idx} 
                className="cursor-pointer transition-all"
                onMouseEnter={() => setActiveIdx(idx)}
                onMouseLeave={() => setActiveIdx(null)}
                onClick={() => setActiveIdx(isActive ? null : idx)}
              >
                <circle 
                  cx={cx} 
                  cy={cy} 
                  r={isActive ? "7" : "5"} 
                  fill={getPointColor(p.x, p.y)} 
                  className="transition-all duration-300 stroke-white stroke-1"
                />
                {!isActive && (
                  <text 
                    x={cx + 7} 
                    y={cy + 3} 
                    fontSize="6" 
                    className="font-medium pointer-events-none fill-gray-500"
                  >
                    {p.label.substring(0, 4)}...
                  </text>
                )}
              </g>
            );
          })}

          {/* Tooltip Layer (Render last to be on top) */}
          {activeIdx !== null && placements[activeIdx] && (
            <g transform={`translate(${mapCoord(placements[activeIdx].x)}, ${200 - mapCoord(placements[activeIdx].y) - 15})`}>
              <rect 
                x="-40" 
                y="-12" 
                width="80" 
                height="14" 
                rx="4" 
                fill="#333" 
                className="shadow-lg"
              />
              <path d="M-4,2 L0,6 L4,2" fill="#333" />
              <text 
                x="0" 
                y="-3" 
                textAnchor="middle" 
                fontSize="7" 
                fill="white" 
                className="font-bold"
              >
                {placements[activeIdx].label}
              </text>
            </g>
          )}
        </svg>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 text-[10px] text-gray-500">
        <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#b91c1c]"></div> 高重要/高難度</div>
        <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#ea580c]"></div> 高重要/低難度</div>
        <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#facc15]"></div> 低重要/高難度</div>
        <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-[#86efac]"></div> 低重要/低難度</div>
      </div>
      <p className="mt-2 text-[9px] text-gray-400 italic text-center">提示：點擊或滑鼠懸停圓點可查看完整描述</p>
    </div>
  );
};

export default QuadrantChart;