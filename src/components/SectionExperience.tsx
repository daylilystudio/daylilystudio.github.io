import { useEffect, useRef, useCallback } from 'react';
import data from '../data/data';

interface Props {
  isActive?: boolean;
}

const STAGGER_DELAY = 600; // ms between each item

const SectionExperience: React.FC<Props> = ({ isActive = false }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const timersRef = useRef<number[]>([]);

  // Reset: remove all .animate classes, scroll to top, clear timers
  const resetAnimation = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    itemRefs.current.forEach((item) => item?.classList.remove('animate'));
    scrollRef.current?.scrollTo({ top: 0 });
  }, []);

  // Play: stagger items in + auto-scroll
  const triggerAnimation = useCallback(() => {
    const container = scrollRef.current;
    const items = itemRefs.current;
    const totalItems = items.filter(Boolean).length;

    items.forEach((item, i) => {
      if (!item) return;

      const timer = window.setTimeout(() => {
        item.classList.add('animate');

        // Auto-scroll the container to keep the item in view
        if (container && i > 0) {
          const itemTop = item.offsetTop - container.offsetTop;
          const targetScroll = Math.max(
            0,
            itemTop - container.clientHeight / 2 + item.clientHeight / 2
          );
          container.scrollTo({ top: targetScroll, behavior: 'smooth' });
        }

        // After last item appears, scroll back to top
        if (i === totalItems - 1) {
          const scrollBackTimer = window.setTimeout(() => {
            container?.scrollTo({ top: 0, behavior: 'smooth' });
          }, 800);
          timersRef.current.push(scrollBackTimer);
        }
      }, (i + 1) * STAGGER_DELAY);

      timersRef.current.push(timer);
    });
  }, []);

  useEffect(() => {
    if (isActive) {
      resetAnimation();
      // Small delay to ensure reset is applied before re-animating
      const startTimer = window.setTimeout(triggerAnimation, 50);
      timersRef.current.push(startTimer);
    } else {
      resetAnimation();
    }
  }, [isActive, triggerAnimation, resetAnimation]);

  return (
    <div
      className="section bg-primary-light bg-no-repeat bg-[size:auto_30%] lg:bg-[size:100%_30%] bg-[position:center_top] relative"
      style={{ backgroundImage: "url(/img/bg_curve.png)" }}
    >
      <div className="relative mx-auto h-full flex flex-col justify-start items-center overflow-hidden">
        <h2 className="flex justify-center items-center h-[30vh]">
          <img src="/img/title_experience.svg" alt="Experience" className="h-[9vh] w-auto" />
        </h2>
        <div
          ref={scrollRef}
          className="timeline-scroll pt-[2vh] h-[60vh] w-full flex flex-col items-center overflow-y-scroll"
        >
          {/* Timeline Items */}
          {data.experience.map((item, i) => (
            <div
              key={i}
              ref={(el) => { itemRefs.current[i] = el; }}
              className={`timeline-item group flex justify-center items-center relative mb-[4vh] z-[5] 
                ${i % 2 === 0 ? 'translate-x-[calc(50%-24px)]' : 'translate-x-[calc(-50%+24px)] flex-row-reverse text-right'}`}
            >
              {/* icon */}
              <div className={`size-12 rounded-full border-4 border-primary-light bg-${item.isSchool ? 'tertiary' : 'secondary'} bg-[size:60%] bg-center bg-no-repeat`}
                style={{ backgroundImage: `url('/img/icon_${item.isSchool ? 'school' : 'work'}.svg')` }} />
              {/* line */}
              <div className={`w-[3rem] h-[1px] bg-${item.isSchool ? 'tertiary' : 'secondary'}`} />
              {/* time */}
              <p className={`text-secondary-light text-sm bg-${item.isSchool ? 'tertiary' : 'secondary'} px-4 py-2 rounded-full font-bold leading-4 text-left whitespace-nowrap`} dangerouslySetInnerHTML={{ __html: item.time }} />
              {/* name & title */}
              <section className={`${i % 2 === 0 ? 'ml-4' : 'mr-4'}`}>
                <h5 className="text-tertiary text-lg font-bold">{item.name}</h5>
                <p className="text-secondary leading-4" dangerouslySetInnerHTML={{ __html: item.title }} />
              </section>
              {/* airplane decorators */}
              <img src="/img/icon_airplane.svg" alt="airplane" className={`absolute top-[-100%] h-auto w-auto opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:top-1/2 -translate-y-1/2
                ${i % 2 === 0 ? '-left-15' : '-right-15'}`} />
            </div>
          ))}
        </div>
        <div className="absolute opacity-15 w-50 h-[70vh] left-1/2 -translate-x-1/2 bottom-0 bg-[linear-gradient(transparent_0%,rgba(0,0,0,0.2),#000,#000,rgba(14,49,80,0))] z-1" />
        <div className="absolute w-[12px] h-[60vh] bottom-[8vh] left-1/2 -translate-x-1/2 bg-[linear-gradient(transparent_0%,rgba(247,234,228,0.7)_30%,rgba(247,234,228,0.7))] z-1"></div>
        <div className="absolute w-[12px] h-[4vh] bottom-[2vh] left-1/2 -translate-x-1/2 bg-[rgba(247,234,228,0.7)] z-1"></div>
      </div>
    </div>
  );
};

export default SectionExperience;
