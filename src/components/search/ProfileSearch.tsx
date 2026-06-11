import { useState } from "react";
import { Plus, X, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ProfileSearchProps {
  onCompare: (usernames: string[]) => void;
  isLoading: boolean;
}

export function ProfileSearch({ onCompare, isLoading }: ProfileSearchProps) {
  const [inputs, setInputs] = useState<string[]>(["", ""]);

  const handleAdd = () => {
    if (inputs.length < 4) {
      setInputs([...inputs, ""]);
    }
  };

  const handleRemove = (index: number) => {
    if (inputs.length > 2) {
      const newInputs = [...inputs];
      newInputs.splice(index, 1);
      setInputs(newInputs);
    }
  };

  const handleChange = (index: number, value: string) => {
    const newInputs = [...inputs];
    newInputs[index] = value;
    setInputs(newInputs);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validInputs = inputs.map((v) => v.trim()).filter(Boolean);
    if (validInputs.length >= 2) {
      onCompare(validInputs);
    }
  };

  return (
    <motion.form 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      onSubmit={handleSubmit} 
      className="w-full max-w-3xl mx-auto flex flex-col gap-4 mb-12"
    >
      <div className="flex flex-col gap-3">
        <AnimatePresence>
          {inputs.map((input, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="flex items-center gap-2"
            >
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder={`Monkeytype Username ${index + 1}`}
                  value={input}
                  onChange={(e) => handleChange(index, e.target.value)}
                  className="w-full bg-sub-alt/10 hover:bg-sub-alt/20 focus:bg-sub-alt/30 border-none rounded-xl px-4 py-4 outline-none text-text transition-all duration-200 font-mono text-lg placeholder:text-sub/50"
                  disabled={isLoading}
                />
              </div>
              {inputs.length > 2 && (
                <button
                  type="button"
                  onClick={() => handleRemove(index)}
                  className="p-4 text-sub hover:text-error transition-colors bg-sub-alt/10 hover:bg-sub-alt/20 rounded-xl flex items-center justify-center"
                  disabled={isLoading}
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="flex justify-between items-center mt-4 px-2">
        <button
          type="button"
          onClick={handleAdd}
          disabled={inputs.length >= 4 || isLoading}
          className="flex items-center gap-2 text-sub hover:text-text transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-mono text-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add User (Max 4)</span>
        </button>

        <button
          type="submit"
          disabled={isLoading || inputs.filter(i => i.trim()).length < 2}
          className="flex items-center gap-2 text-sub hover:text-main font-mono text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <div className="w-4 h-4 border-2 border-sub border-t-transparent rounded-full animate-spin" />
          ) : (
            <Search className="w-4 h-4" />
          )}
          <span>Compare</span>
        </button>
      </div>
    </motion.form>
  );
}
