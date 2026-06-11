import { Header } from "./components/layout/Header";
import { ProfileSearch } from "./components/search/ProfileSearch";
import { ComparisonDashboard } from "./components/dashboard/ComparisonDashboard";
import { useProfiles } from "./hooks/useProfiles";
import { AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function App() {
  const { profiles, isLoading, error, compareProfiles } = useProfiles();

  return (
    <div className="min-h-screen bg-background text-text selection:bg-main selection:text-background font-sans px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <Header />
        
        <main className="py-8">
          <div className="text-center mb-16 mt-8">
            <h2 className="text-2xl md:text-3xl font-mono text-sub mb-4">
              compare <span className="text-main">typing</span> skills
            </h2>
            <p className="text-sub/50 font-mono text-sm max-w-2xl mx-auto">
              enter up to 4 monkeytype usernames to see a detailed side-by-side comparison.
            </p>
          </div>

          <ProfileSearch onCompare={compareProfiles} isLoading={isLoading} />

          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                key="error"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="max-w-3xl mx-auto mb-8 p-4 bg-error/10 border border-error text-error rounded-lg flex items-center gap-3"
              >
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p>{error}</p>
              </motion.div>
            )}

            {profiles.length >= 2 && (
              <ComparisonDashboard key="dashboard" profiles={profiles} />
            )}
          </AnimatePresence>
        </main>
        
        <footer className="text-center py-8 text-sub text-sm">
          <p>Not affiliated with Monkeytype.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
