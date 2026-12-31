import { useRef, type ReactNode } from 'react';
import { AnimatePresence, motion, useInView, type HTMLMotionProps } from 'framer-motion';

export const ORGANIC_EASE = [0.22, 1, 0.36, 1] as const;

export const blurMaskItemVariants = {
  hidden: {
    opacity: 0,
    x: -24,
    filter: 'blur(10px)',
    clipPath: 'inset(0 100% 0 0)',
  },
  visible: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    clipPath: 'inset(0 0% 0 0)',
    transition: {
      duration: 0.65,
      ease: ORGANIC_EASE,
    },
  },
};

export const blurMaskContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

interface BlurMaskRevealProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}

/**
 * Left-to-right blur-mask reveal.
 * Observes an unclipped outer wrapper via useInView so clip-path never breaks
 * IntersectionObserver detection on scroll, jump, or language switches.
 */
export function BlurMaskReveal({
  children,
  delay = 0,
  className = '',
  immediate = false,
  ...rest
}: BlurMaskRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  const shouldShow = immediate || inView;

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{
          opacity: 0,
          x: -24,
          filter: 'blur(10px)',
          clipPath: 'inset(0 100% 0 0)',
        }}
        animate={
          shouldShow
            ? {
                opacity: 1,
                x: 0,
                filter: 'blur(0px)',
                clipPath: 'inset(0 0% 0 0)',
              }
            : {
                opacity: 0,
                x: -24,
                filter: 'blur(10px)',
                clipPath: 'inset(0 100% 0 0)',
              }
        }
        transition={{
          duration: 0.6,
          delay,
          ease: ORGANIC_EASE,
        }}
        {...rest}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface BlurMaskGroupProps {
  children: ReactNode;
  className?: string;
  immediate?: boolean;
}

export function BlurMaskGroup({
  children,
  className = '',
  immediate = false,
}: BlurMaskGroupProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  const shouldShow = immediate || inView;

  return (
    <div ref={ref}>
      <motion.div
        variants={blurMaskContainerVariants}
        initial="hidden"
        animate={shouldShow ? 'visible' : 'hidden'}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface BlurMaskItemProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  className?: string;
}

export function BlurMaskItem({ children, className = '', ...rest }: BlurMaskItemProps) {
  return (
    <motion.div variants={blurMaskItemVariants} className={className} {...rest}>
      {children}
    </motion.div>
  );
}

interface LangTextTransitionProps {
  langKey: string;
  children: ReactNode;
  className?: string;
}

/**
 * Smooth horizontal blur-slide transition whenever the user switches EN / বাংলা / हिन्दी.
 */
export function LangTextTransition({
  langKey,
  children,
  className = '',
}: LangTextTransitionProps) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={langKey}
        initial={{ opacity: 0, x: -10, filter: 'blur(4px)' }}
        animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, x: 10, filter: 'blur(4px)' }}
        transition={{ duration: 0.22, ease: ORGANIC_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
