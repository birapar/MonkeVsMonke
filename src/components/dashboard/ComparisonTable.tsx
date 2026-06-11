import type { ProcessedProfile } from "../../api/monkeytype";
import { formatNumber } from "../../utils/formatters";
import { motion } from "framer-motion";

interface ComparisonTableProps {
  profiles: ProcessedProfile[];
}

export function ComparisonTable({ profiles }: ComparisonTableProps) {
  const getWinnerClass = (values: number[], index: number, higherIsBetter = true) => {
    // filter out 0s if they mean "no data"
    const validValues = values.filter(v => v > 0);
    if (validValues.length === 0) return "text-sub";

    const max = Math.max(...validValues);
    const min = Math.min(...validValues);
    const val = values[index];
    
    if (val === 0) return "text-sub opacity-50";

    if (higherIsBetter) {
      if (val === max && validValues.length > 1 && val !== min) return "text-main font-bold";
    } else {
      if (val === min && validValues.length > 1 && val !== max) return "text-main font-bold";
    }
    return "text-text";
  };

  const getPbValue = (profile: ProcessedProfile, type: "time" | "words", key: string, metric: "wpm" | "acc" = "wpm") => {
    const pbs = type === "time" ? profile.personalBestsTime[key] : profile.personalBestsWords[key];
    if (!pbs || pbs.length === 0) return 0;
    // PBs are usually arrays, take the max wpm
    const best = pbs.reduce((prev, current) => (prev.wpm > current.wpm) ? prev : current);
    return best[metric] || 0;
  };

  const timeKeys = ["15", "30", "60", "120"];
  const wordKeys = ["10", "25", "50", "100"];

  const renderSection = (title: string, type: "time" | "words", keys: string[], suffix: string = "") => {
    return (
      <div className="mb-12">
        <h3 className="text-xl text-sub font-mono mb-4 lowercase">{title}</h3>
        <div className="overflow-x-auto rounded-xl border-none bg-sub-alt/10">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-sub-alt/30">
                <th className="p-4 font-mono font-normal text-sub w-1/4 lowercase">metric</th>
                {profiles.map(p => (
                  <th key={p.username} className="p-4 font-mono font-normal text-sub lowercase">
                    {p.username}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {keys.map((key, i) => {
                const valuesWpm = profiles.map(p => getPbValue(p, type, key, "wpm"));
                const valuesAcc = profiles.map(p => getPbValue(p, type, key, "acc"));
                
                return (
                  <tr 
                    key={key} 
                    className={`border-b border-sub-alt/10 hover:bg-sub-alt/10 transition-colors ${i === keys.length - 1 ? 'border-b-0' : ''}`}
                  >
                    <td className="p-4 text-sub font-mono">{key}{suffix}</td>
                    {profiles.map((p, index) => {
                      const wpm = valuesWpm[index];
                      const acc = valuesAcc[index];
                      return (
                        <td key={p.username} className="p-4">
                          <div className="flex flex-col">
                            {wpm > 0 ? (
                              <>
                                <span className={`text-lg font-mono ${getWinnerClass(valuesWpm, index, true)}`}>
                                  {formatNumber(wpm)} wpm
                                </span>
                                <span className={`text-xs font-mono mt-1 ${getWinnerClass(valuesAcc, index, true)}`}>
                                  {formatNumber(acc)}% acc
                                </span>
                              </>
                            ) : (
                              <span className="text-sub/50 italic text-sm">-</span>
                            )}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="mb-12"
    >
      {renderSection("Time Tests", "time", timeKeys, "s")}
      {renderSection("Words Tests", "words", wordKeys, " words")}
    </motion.div>
  );
}
