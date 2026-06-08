import React from 'react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

interface Props {
  children: React.ReactNode;
  className?: string;
  animation?: 'fadeInUp' | 'slideInLeft' | 'slideInRight' | 'scaleIn' | 'fadeIn';
  delay?: number;
  threshold?: number;
}

const animationClasses = {
  fadeInUp: {
    hidden: 'opacity-0 translate-y-12',
    visible: 'opacity-100 translate-y-0',
  },
  slideInLeft: {
    hidden: 'opacity-0 -translate-x-12',
    visible: 'opacity-100 translate-x-0',
  },
  slideInRight: {
    hidden: 'opacity-0 translate-x-12',
    visible: 'opacity-100 translate-x-0',
  },
  scaleIn: {
    hidden: 'opacity-0 scale-90',
    visible: 'opacity-100 scale-100',
  },
  fadeIn: {
    hidden: 'opacity-0',
    visible: 'opacity-100',
  },
};

export function AnimatedSection({
  children,
  className = '',
  animation = 'fadeInUp',
  delay = 0,
  threshold = 0.1,
}: Props) {
  const { ref, isVisible } = useScrollAnimation(threshold);
  const anim = animationClasses[animation];

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className={`transition-all duration-700 ease-out ${
        isVisible ? anim.visible : anim.hidden
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </section>
  );
}

interface DivProps extends Omit<Props, 'className'> {
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

export function AnimatedDiv({
  children,
  className = '',
  animation = 'fadeInUp',
  delay = 0,
  threshold = 0.1,
}: DivProps) {
  const { ref, isVisible } = useScrollAnimation(threshold);
  const anim = animationClasses[animation];

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`transition-all duration-700 ease-out ${
        isVisible ? anim.visible : anim.hidden
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
