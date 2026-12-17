"use client";

import { useEffect } from "react";

type ScrollToTopProps = {
  trigger: string;
  behavior?: ScrollBehavior;
};

export default function ScrollToTop({
  trigger,
  behavior = "smooth",
}: ScrollToTopProps) {
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior,
    });
  }, [trigger, behavior]);

  return null;
}
