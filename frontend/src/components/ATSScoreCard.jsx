import { motion } from 'framer-motion';

export default function ATSScoreCard({ score, size = 'md', label = 'ATS Score' }) {
  const radius = size === 'lg' ? 70 : size === 'md' ? 55 : 40;
  const stroke = size === 'lg' ? 8 : 6;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const getColor = (s) => {
    if (s >= 80) return { stroke: '#A3FF12', text: 'text-lime', bg: 'bg-lime/10' };
    if (s >= 60) return { stroke: '#22D3EE', text: 'text-cyan', bg: 'bg-cyan/10' };
    return { stroke: '#7C3AED', text: 'text-purple-light', bg: 'bg-purple/10' };
  };

  const colors = getColor(score);
  const svgSize = (radius + stroke) * 2;

  return (
    <div className={`card flex flex-col items-center ${colors.bg}`}>
      <p className="text-sm text-gray-400 mb-4 font-medium">{label}</p>
      <div className="relative">
        <svg width={svgSize} height={svgSize} className="-rotate-90">
          <circle
            cx={svgSize / 2}
            cy={svgSize / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth={stroke}
          />
          <motion.circle
            cx={svgSize / 2}
            cy={svgSize / 2}
            r={radius}
            fill="none"
            stroke={colors.stroke}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className={`font-display font-bold ${size === 'lg' ? 'text-4xl' : size === 'md' ? 'text-3xl' : 'text-xl'} ${colors.text}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {score}
          </motion.span>
          <span className="text-xs text-gray-500">/ 100</span>
        </div>
      </div>
      <p className={`mt-3 text-sm font-medium ${colors.text}`}>
        {score >= 80 ? 'Excellent' : score >= 60 ? 'Good' : 'Needs Work'}
      </p>
    </div>
  );
}
