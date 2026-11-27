"use client";

import { createContext, useContext, useState } from "react";

const AudioContext = createContext<{
  current: string | null;
  setCurrent: (src: string | null) => void;
}>({ current: null, setCurrent: () => {} });

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [current, setCurrent] = useState<string | null>(null);
  return (
    <AudioContext.Provider value={{ current, setCurrent }}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  return useContext(AudioContext);
}
