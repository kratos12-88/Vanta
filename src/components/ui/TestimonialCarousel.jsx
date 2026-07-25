import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { stories } from "../../data/results.js";

export default function TestimonialCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selected, setSelected] = useState(0);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => emblaApi.off("select", onSelect);
  }, [emblaApi]);

  return (
    <div>
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {stories.map((story) => (
            <div key={story.name} className="min-w-0 flex-[0_0_100%] px-1 sm:flex-[0_0_60%] lg:flex-[0_0_44%]">
              <figure className="mr-4 flex h-full flex-col rounded-2xl border border-border bg-surface p-8">
                <blockquote className="font-display text-lg font-medium leading-snug text-text sm:text-xl">
                  “{story.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span className="text-sm font-semibold text-text">{story.name}</span>
                  <span className="rounded-full border border-border-strong px-2.5 py-1 text-[0.65rem] uppercase tracking-wide text-text-secondary">
                    {story.tag}
                  </span>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <div className="flex gap-1.5" role="tablist" aria-label="Testimonial slides">
          {stories.map((story, i) => (
            <button
              key={story.name}
              role="tab"
              aria-selected={selected === i}
              aria-label={`Show testimonial from ${story.name}`}
              onClick={() => emblaApi && emblaApi.scrollTo(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                selected === i ? "w-6 bg-accent" : "w-1.5 bg-border-strong"
              }`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={scrollPrev}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-text-secondary transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowLeft size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={scrollNext}
            aria-label="Next testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong text-text-secondary transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
