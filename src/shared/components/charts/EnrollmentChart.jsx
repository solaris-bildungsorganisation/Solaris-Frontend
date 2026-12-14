import { useId } from 'react';
import { ENROLL_POINTS, MONTHS } from '../../data';
import { smoothPath } from '../../utils/smoothPath';

/** Enrollment line chart shown on the dashboard home. */
export function EnrollmentChart() {
  const uid = useId().replace(/:/g, '');
  const line = smoothPath(ENROLL_POINTS);
  const area = `${line} L1079 289 L62 289 Z`;
  const grid = [
    { y: 36, label: '200' },
    { y: 87, label: '100' },
    { y: 137, label: '80' },
    { y: 188, label: '40' },
    { y: 238, label: '20' },
    { y: 289, label: '0' },
  ];
  return (
    <div className="relative px-0 pb-0">
      <svg className="block h-auto w-full" viewBox="0 0 1088 346" role="img" aria-label="Enrollment by month">
        <defs>
          <linearGradient id={`area-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#dbeafe" stopOpacity=".75" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {grid.map((g) => (
          <g key={g.label}>
            <line x1="62" x2="1088" y1={g.y} y2={g.y} stroke="#e6ebf0" strokeDasharray="3 4" />
            <text x="51" y={g.y + 4} textAnchor="end" fontSize="12" fill="#737b83">
              {g.label}
            </text>
          </g>
        ))}
        <path d={area} fill={`url(#area-${uid})`} />
        <path d={line} fill="none" stroke="#206f6f" strokeWidth="3.200" strokeLinejoin="round" />
        {MONTHS.map((m, i) => (
          <text key={m} x={102 + i * 83.2} y="306" textAnchor="middle" fontSize="12" fill="#737b83">
            {m}
          </text>
        ))}
        <circle cx="529" cy="81" r="11" fill="#fff" stroke="#206f6f" strokeWidth="4" />
      </svg>
      <div className="absolute left-[562px] top-[39px] flex w-[150px] flex-col gap-[10px] rounded-lg bg-white px-5 py-4 shadow-[0_6px_20px_rgba(30,40,60,.12)]">
        <span className="text-[13px] text-[#4b5675]">Total Enrollments</span>
        <span className="flex items-center gap-2 text-[15px] font-bold text-[#0f172a]">
          1,280
          <em className="rounded-[4px] border border-[#bfe8cf] bg-[#e8f8ee] px-[6px] py-[1px] text-[10px] font-medium not-italic text-[#15803d]">
            +19%
          </em>
        </span>
      </div>
    </div>
  );
}
