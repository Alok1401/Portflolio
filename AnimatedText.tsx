import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

const Character: React.FC<{
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}> = ({ char, progress, range }) => {
  // Translate scroll progress to opacity from 0.2 to 1.0
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      {/* Invisible placeholder for size and layout */}
      <span className="opacity-0 select-none" aria-hidden="true">
        {char === ' ' ? '\u00A0' : char}
      </span>
      {/* Absolutely positioned animated character */}
      <motion.span style={{ opacity }} className="absolute left-0 top-0">
        {char === ' ' ? '\u00A0' : char}
      </motion.span>
    </span>
  );
};

export const AnimatedText: React.FC<AnimatedTextProps> = ({ text, className = "", style }) => {
  const elementRef = useRef<HTMLParagraphElement>(null);
  
  // Track scroll position relative to the paragraph element
  const { scrollYProgress } = useScroll({
    target: elementRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const chars = text.split('');
  const amount = chars.length;

  return (
    <p ref={elementRef} className={`flex flex-wrap justify-center ${className}`} style={style}>
      {chars.map((char, index) => {
        // Distribute the scroll reveals across characters
        const start = index / amount;
        const end = Math.min(1, (index + 2) / amount); // 2-character overlap for smooth fading flow
        return (
          <Character
            key={index}
            char={char}
            progress={scrollYProgress}
            range={[start, end]}
          />
        );
      })}
    </p>
  );
};
