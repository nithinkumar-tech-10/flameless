"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

interface IntroContextValue {
  introDone: boolean;
  markIntroDone: () => void;
}

const IntroContext = createContext<IntroContextValue>({
  introDone: false,
  markIntroDone: () => {},
});

export function IntroProvider({ children }: { children: ReactNode }) {
  const [introDone, setIntroDone] = useState(false);

  const markIntroDone = useCallback(() => {
    setIntroDone((prev) => {
      if (!prev && typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("ff:intro-done"));
      }
      return true;
    });
  }, []);

  return (
    <IntroContext.Provider value={{ introDone, markIntroDone }}>
      {children}
    </IntroContext.Provider>
  );
}

export function useIntro() {
  return useContext(IntroContext);
}
