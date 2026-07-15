"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import Lenis from "lenis";

type LenisStore = {
  get: () => Lenis | null;
};

const LenisContext = createContext<LenisStore>({ get: () => null });

export function useLenis() {
  return useContext(LenisContext).get();
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const store = useMemo<LenisStore>(
    () => ({
      get: () => lenisRef.current,
    }),
    [],
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) return;

    const instance = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    });

    lenisRef.current = instance;

    let frame = 0;
    const raf = (time: number) => {
      instance.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      instance.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <LenisContext.Provider value={store}>{children}</LenisContext.Provider>
  );
}
