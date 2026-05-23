import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export const WordsPullUp = ({ text, className, showAsterisk, delayOffset = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const words = text.split(" ");

  return (
    <span ref={ref} className={`inline-flex flex-wrap ${className}`}>
      {words.map((word, i) => (
        <span key={i} className="relative overflow-hidden inline-block mr-[0.2em]">
          <motion.span
            initial={{ y: "100%" }}
            animate={isInView ? { y: 0 } : { y: "100%" }}
            transition={{ duration: 0.8, delay: delayOffset + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="inline-block"
          >
            {word}
            {showAsterisk && i === words.length - 1 && (
              <span className="absolute top-[0.65em] -right-[0.3em] text-[0.31em]">*</span>
            )}
          </motion.span>
        </span>
      ))}
    </span>
  );
};

export const WordsPullUpMultiStyle = ({ segments, className }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  let globalWordIndex = 0;

  return (
    <div ref={ref} className={`inline-flex flex-wrap justify-center ${className}`}>
      {segments.map((segment, sIdx) => {
        const words = segment.text.split(" ");
        return (
          <span key={sIdx} className={segment.className}>
            {words.map((word, wIdx) => {
              const delay = globalWordIndex * 0.08;
              globalWordIndex++;
              return (
                <span key={wIdx} className="relative overflow-hidden inline-block mr-[0.25em]">
                  <motion.span
                    initial={{ y: "110%" }}
                    animate={isInView ? { y: 0 } : { y: "110%" }}
                    transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>
              );
            })}
          </span>
        );
      })}
    </div>
  );
};

const Character = ({ char, progress, range }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <motion.span style={{ opacity }}>
      {char === " " ? "\u00A0" : char}
    </motion.span>
  );
};

export const CharacterReveal = ({ text }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.2"],
  });

  const characters = text.split("");

  return (
    <p ref={ref} className="text-zinc-800 text-xs sm:text-sm md:text-base leading-relaxed flex flex-wrap">
      {characters.map((char, i) => {
        const start = i / characters.length;
        const end = start + 0.1;
        return (
          <Character key={i} char={char} progress={scrollYProgress} range={[start, end]} />
        );
      })}
    </p>
  );
};
