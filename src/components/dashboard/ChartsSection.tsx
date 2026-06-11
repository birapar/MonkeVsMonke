import type { ProcessedProfile } from "../../api/monkeytype";
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { motion } from "framer-motion";

interface ChartsSectionProps {
  profiles: ProcessedProfile[];
}

const COLORS = ["#e2b714", "#ca4754", "#74b0df", "#d1d0c5"]; // Main, Error, additional accent, text

export function ChartsSection({ profiles }: ChartsSectionProps) {
  const getPbValue = (profile: ProcessedProfile, type: "time" | "words", key: string) => {
    const pbs = type === "time" ? profile.personalBestsTime[key] : profile.personalBestsWords[key];
    if (!pbs || pbs.length === 0) return 0;
    const best = pbs.reduce((prev, current) => (prev.wpm > current.wpm) ? prev : current);
    return best.wpm || 0;
  };

  const timeKeys = ["15", "30", "60", "120"];
  const wordKeys = ["10", "25", "50", "100"];

  const timeData = timeKeys.map(key => {
    const dataPoint: any = { name: `${key}s` };
    profiles.forEach(p => {
      dataPoint[p.username] = getPbValue(p, "time", key);
    });
    return dataPoint;
  });

  const wordsData = wordKeys.map(key => {
    const dataPoint: any = { name: `${key}w` };
    profiles.forEach(p => {
      dataPoint[p.username] = getPbValue(p, "words", key);
    });
    return dataPoint;
  });

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-sub-alt/90 border-none rounded-lg p-3 shadow-xl backdrop-blur-sm">
          <p className="text-sub mb-2 font-mono">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center gap-2 text-sm font-mono" style={{ color: entry.color }}>
              <span>{entry.name}:</span>
              <span className="font-bold">{entry.value > 0 ? entry.value : "N/A"} wpm</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12"
    >
      <div className="bg-sub-alt/10 border-none p-6 rounded-xl">
        <h3 className="text-xl font-mono text-sub mb-6 lowercase">time tests (wpm)</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={timeData} margin={{ top: 5, right: 0, left: -20, bottom: 5 }}>
              <XAxis dataKey="name" stroke="#646669" tick={{ fontFamily: 'monospace', fill: '#646669' }} axisLine={false} tickLine={false} />
              <YAxis stroke="#646669" tick={{ fontFamily: 'monospace', fill: '#646669' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(100, 102, 105, 0.1)' }} />
              <Legend wrapperStyle={{ paddingTop: '20px', fontFamily: 'monospace' }} iconType="circle" />
              {profiles.map((p, i) => (
                <Bar key={p.username} dataKey={p.username} fill={COLORS[i % COLORS.length]} radius={[4, 4, 0, 0]} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-sub-alt/10 border-none p-6 rounded-xl">
        <h3 className="text-xl font-mono text-sub mb-6 lowercase">words tests (wpm)</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={wordsData} margin={{ top: 5, right: 0, left: -20, bottom: 5 }}>
              <XAxis dataKey="name" stroke="#646669" tick={{ fontFamily: 'monospace', fill: '#646669' }} axisLine={false} tickLine={false} />
              <YAxis stroke="#646669" tick={{ fontFamily: 'monospace', fill: '#646669' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(100, 102, 105, 0.1)' }} />
              <Legend wrapperStyle={{ paddingTop: '20px', fontFamily: 'monospace' }} iconType="circle" />
              {profiles.map((p, i) => (
                <Bar key={p.username} dataKey={p.username} fill={COLORS[i % COLORS.length]} radius={[4, 4, 0, 0]} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
}
