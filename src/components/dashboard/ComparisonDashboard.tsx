import { ProcessedProfile } from "../../api/monkeytype";
import { ProfileCards } from "./ProfileCards";
import { ComparisonTable } from "./ComparisonTable";
import { ChartsSection } from "./ChartsSection";
import { motion } from "framer-motion";

interface ComparisonDashboardProps {
  profiles: ProcessedProfile[];
}

export function ComparisonDashboard({ profiles }: ComparisonDashboardProps) {
  if (profiles.length < 2) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full max-w-6xl mx-auto"
    >
      <ProfileCards profiles={profiles} />
      <ComparisonTable profiles={profiles} />
      <ChartsSection profiles={profiles} />
    </motion.div>
  );
}
