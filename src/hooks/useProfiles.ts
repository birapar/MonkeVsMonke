import { useState } from "react";
import { fetchProfile, ProcessedProfile } from "../api/monkeytype";

export function useProfiles() {
  const [profiles, setProfiles] = useState<ProcessedProfile[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const compareProfiles = async (usernames: string[]) => {
    setIsLoading(true);
    setError(null);
    setProfiles([]);

    try {
      const uniqueUsernames = Array.from(new Set(usernames.map(u => u.trim()))).filter(Boolean);
      
      const promises = uniqueUsernames.map(fetchProfile);
      const results = await Promise.allSettled(promises);
      
      const successfulProfiles: ProcessedProfile[] = [];
      const failedUsernames: string[] = [];
      let rateLimitHit = false;

      results.forEach((result, index) => {
        if (result.status === "fulfilled") {
          successfulProfiles.push(result.value);
        } else {
          failedUsernames.push(uniqueUsernames[index]);
          if (result.reason.message.includes("Rate limit")) {
            rateLimitHit = true;
          }
        }
      });

      if (rateLimitHit) {
        setError("Rate limit exceeded. Please wait a few seconds and try again.");
      } else if (failedUsernames.length > 0) {
        setError(`Could not fetch data for: ${failedUsernames.join(", ")}`);
      }

      setProfiles(successfulProfiles);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return { profiles, isLoading, error, compareProfiles };
}
