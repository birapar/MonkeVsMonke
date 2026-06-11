import { ProcessedProfile } from "../../api/monkeytype";
import { formatDate, formatDuration } from "../../utils/formatters";
import { motion } from "framer-motion";

interface ProfileCardsProps {
  profiles: ProcessedProfile[];
}

export function ProfileCards({ profiles }: ProfileCardsProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      {profiles.map((profile, i) => (
        <motion.div
          key={profile.username}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="bg-sub-alt/10 p-6 rounded-xl relative overflow-hidden group transition-all duration-300 hover:bg-sub-alt/20"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-main opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <h2 className="text-2xl font-bold text-text truncate mb-1">
            {profile.username}
          </h2>
          <p className="text-xs text-sub mb-4 font-mono">
            Joined {formatDate(profile.addedAt)}
          </p>
          
          <div className="space-y-3 mt-6">
            <div className="flex justify-between items-center text-sm">
              <span className="text-sub">Level / XP</span>
              <span className="text-text font-medium font-mono">{Math.floor(profile.xp / 1000)} / {profile.xp.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-sub">Tests</span>
              <span className="text-text font-medium font-mono">{profile.completedTests.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-sub">Time Typed</span>
              <span className="text-text font-medium font-mono">{formatDuration(profile.timeTyping)}</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
