export interface PersonalBest {
  acc: number;
  consistency: number;
  difficulty: string;
  language: string;
  raw: number;
  wpm: number;
  timestamp: number;
  punctuation: boolean;
  lazyMode?: boolean;
  numbers?: boolean;
}

export interface UserProfileRaw {
  message: string;
  data: {
    name: string;
    addedAt: number;
    typingStats: {
      completedTests: number;
      startedTests: number;
      timeTyping: number;
    };
    personalBests: {
      time: Record<string, PersonalBest[]>;
      words: Record<string, PersonalBest[]>;
    };
    xp: number;
    uid: string;
    allTimeLbs?: {
      time: Record<string, any>;
    };
  };
}

export interface ProcessedProfile {
  username: string;
  addedAt: number;
  completedTests: number;
  timeTyping: number;
  xp: number;
  highestWpm: number;
  highestRaw: number;
  averageWpm: number;
  averageAccuracy: number;
  averageConsistency: number;
  personalBestsTime: Record<string, PersonalBest[]>;
  personalBestsWords: Record<string, PersonalBest[]>;
  allTimeLbs: Record<string, any> | undefined;
}

const CACHE_KEY = "monke_profiles_cache";

function getCache(): Record<string, { data: ProcessedProfile; timestamp: number }> {
  try {
    const stored = localStorage.getItem(CACHE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

function setCache(username: string, data: ProcessedProfile) {
  try {
    const cache = getCache();
    cache[username.toLowerCase()] = { data, timestamp: Date.now() };
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch (e) {
    console.error("Failed to set cache", e);
  }
}

function processProfile(raw: UserProfileRaw["data"]): ProcessedProfile {
  let highestWpm = 0;
  let highestRaw = 0;
  let totalWpm = 0;
  let totalAcc = 0;
  let totalConsistency = 0;
  let pbCount = 0;

  const pbs = [
    ...Object.values(raw.personalBests?.time || {}).flat(),
    ...Object.values(raw.personalBests?.words || {}).flat(),
  ];

  for (const pb of pbs) {
    if (pb.wpm > highestWpm) highestWpm = pb.wpm;
    if (pb.raw > highestRaw) highestRaw = pb.raw;
    totalWpm += pb.wpm;
    totalAcc += pb.acc;
    totalConsistency += pb.consistency;
    pbCount++;
  }

  return {
    username: raw.name,
    addedAt: raw.addedAt,
    completedTests: raw.typingStats?.completedTests || 0,
    timeTyping: raw.typingStats?.timeTyping || 0,
    xp: raw.xp || 0,
    highestWpm: pbCount > 0 ? highestWpm : 0,
    highestRaw: pbCount > 0 ? highestRaw : 0,
    averageWpm: pbCount > 0 ? totalWpm / pbCount : 0,
    averageAccuracy: pbCount > 0 ? totalAcc / pbCount : 0,
    averageConsistency: pbCount > 0 ? totalConsistency / pbCount : 0,
    personalBestsTime: raw.personalBests?.time || {},
    personalBestsWords: raw.personalBests?.words || {},
    allTimeLbs: raw.allTimeLbs?.time,
  };
}

export async function fetchProfile(username: string): Promise<ProcessedProfile> {
  const cache = getCache();
  const lowerName = username.toLowerCase();
  
  // Cache expires after 5 minutes
  if (cache[lowerName] && Date.now() - cache[lowerName].timestamp < 5 * 60 * 1000) {
    return cache[lowerName].data;
  }

  const response = await fetch(`https://api.monkeytype.com/users/${username}/profile`);
  
  if (response.status === 429) {
    throw new Error("Rate limit exceeded. Please wait a few seconds.");
  }
  
  if (!response.ok) {
    throw new Error("User not found or API error.");
  }

  const result = (await response.json()) as UserProfileRaw;

  if (result.message === "User not found" || !result.data || !result.data.name) {
    throw new Error("User not found.");
  }

  const processed = processProfile(result.data);
  setCache(lowerName, processed);
  return processed;
}
