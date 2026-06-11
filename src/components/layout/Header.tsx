import { Keyboard } from "lucide-react";
import { motion } from "framer-motion";

export function Header() {
  return (
    <header className="flex items-center justify-between py-8">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 text-sub hover:text-text transition-colors cursor-pointer"
      >
        <Keyboard className="w-6 h-6" />
        <h1 className="text-2xl font-mono">monkevsmonke</h1>
      </motion.div>
    </header>
  );
}
