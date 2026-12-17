"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";

type LearningCarouselProps = {
  title: string;
  previousLabel: string;
  nextLabel: string;
  children: ReactNode;
};

export default function LearningCarousel({
  title,
  previousLabel,
  nextLabel,
  children,
}: LearningCarouselProps) {
  const titleId = useId();
  const trackId = useId();
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ atStart: true, atEnd: true });

  useEffect(() => {
    const list = track.current;
    if (!list) return;

    function updateEdges() {
      if (!list) return;

      const { scrollLeft, scrollWidth, clientWidth } = list;
      setEdges({
        atStart: scrollLeft <= 1,
        atEnd: scrollLeft + clientWidth >= scrollWidth - 1,
      });
    }

    const observer = new ResizeObserver(updateEdges);
    observer.observe(list);
    list.addEventListener("scroll", updateEdges, { passive: true });

    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", updateEdges);
    };
  }, []);

  function move(direction: -1 | 1) {
    const list = track.current;
    if (!list) return;
    const [first, second] = list.querySelectorAll<HTMLLIElement>(":scope > li");
    if (!first || !second) return;

    list.scrollBy({
      left: direction * (second.offsetLeft - first.offsetLeft),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <section aria-labelledby={titleId} className="mt-10">
      <h3 id={titleId} className="mb-3 text-xl font-bold text-deep-blue">{title}</h3>
      <div className="v2-carousel">
        <button
          type="button"
          aria-label={previousLabel}
          aria-controls={trackId}
          className="v2-carousel-button"
          disabled={edges.atStart}
          onClick={() => move(-1)}
        >
          <FontAwesomeIcon icon={faChevronLeft} aria-hidden="true" className="size-4" />
        </button>
        <ul
          ref={track}
          id={trackId}
          tabIndex={0}
          aria-labelledby={titleId}
          className="v2-learning-track relative grid min-w-0 grid-flow-col auto-cols-[86%] gap-4 overflow-x-auto overscroll-x-contain px-1 pt-2 pb-3 md:auto-cols-[calc((100%-1rem)/2)] lg:auto-cols-[calc((100%-2rem)/3)]"
        >
          {children}
        </ul>
        <button
          type="button"
          aria-label={nextLabel}
          aria-controls={trackId}
          className="v2-carousel-button"
          disabled={edges.atEnd}
          onClick={() => move(1)}
        >
          <FontAwesomeIcon icon={faChevronRight} aria-hidden="true" className="size-4" />
        </button>
      </div>
    </section>
  );
}
