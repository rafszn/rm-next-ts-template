"use client";

import { useEffect, RefObject } from "react";
import Lenis from "lenis";

type UseSmoothScrollOptions = {
  enabled?: boolean;
  wrapper?: RefObject<HTMLElement | null>;
};

const useSmoothScroll = ({
  enabled = true,
  wrapper,
}: UseSmoothScrollOptions = {}): void => {
  useEffect(() => {
    if (!enabled) return;

    const lenis = new Lenis({
      lerp: 0.05,
      smoothWheel: true,
      wrapper: wrapper?.current ?? window,
    });

    let frameId: number;

    const animate = (time: number) => {
      lenis.raf(time);
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, [enabled, wrapper]);
};

export default useSmoothScroll;
