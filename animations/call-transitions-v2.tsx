/**
 * Animation system for new event-driven call system (v2)
 * 
 * Provides buttery smooth animations for all state transitions and components
 * Reference: CLIENT_IMPLEMENTATION.md - Animation Requirements
 */

'use client';

import React, { ReactNode } from 'react';
import { motion, AnimatePresence, Variants, TargetAndTransition } from 'framer-motion';
import { ClientCallStateType } from '@/types/call-state-v2';

/**
 * Animation timing constants
 */
export const ANIMATION_TIMING = {
  FAST: 0.15,      // 150ms - micro-interactions, button clicks
  MEDIUM: 0.3,     // 300ms - state transitions, component entry/exit
  SLOW: 0.5,       // 500ms - major state changes
} as const;

/**
 * Animation easing presets
 */
export const ANIMATION_EASING = {
  SPRING: { type: 'spring', stiffness: 400, damping: 17 },
  EASE_IN_OUT: [0.4, 0, 0.2, 1],
  EASE_OUT: [0, 0, 0.2, 1],
  EASE_IN: [0.4, 0, 1, 1],
} as const;

/**
 * State transition variants
 * Using variant names that can be referenced in motion components
 */
const stateTransitionVariants: Record<ClientCallStateType, Variants> = {
  IDLE: {
    initial: { opacity: 0, scale: 0.95, y: 20 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 0.95, y: -20 },
  },
  RINGING: {
    initial: { opacity: 0, scale: 0.9, y: 30 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 1.05, y: -30 },
  },
  CONNECTING: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
  },
  ACTIVE: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },
  RECONNECTING: {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.9 },
  },
  ENDED: {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -30 },
  },
};

/**
 * Helper to extract animation props from variants
 */
function getAnimationProps(variant: Variants): {
  initial: TargetAndTransition;
  animate: TargetAndTransition;
  exit: TargetAndTransition;
} {
  const getValue = (value: Variants[string] | undefined): TargetAndTransition => {
    if (!value) {
      return {};
    }
    // Since we define variants as objects, they should always be objects
    // Type assertion is safe here because we control the variant definitions
    return value as TargetAndTransition;
  };

  return {
    initial: getValue(variant.initial),
    animate: getValue(variant.animate),
    exit: getValue(variant.exit),
  };
}

/**
 * Component transition wrapper
 * Handles smooth transitions between different call states
 */
interface CallStateTransitionProps {
  state: ClientCallStateType;
  children: ReactNode;
  className?: string;
}

export const CallStateTransition: React.FC<CallStateTransitionProps> = ({
  state,
  children,
  className = '',
}) => {
  const variant = stateTransitionVariants[state];
  const { initial, animate, exit } = getAnimationProps(variant);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={state}
        initial={initial}
        animate={animate}
        exit={exit}
        transition={{
          duration: ANIMATION_TIMING.MEDIUM,
          ease: ANIMATION_EASING.EASE_IN_OUT,
        }}
        className={`w-full h-full ${className}`}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

/**
 * Stagger container for animating multiple children in sequence
 */
interface StaggerContainerProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export const StaggerContainer: React.FC<StaggerContainerProps> = ({
  children,
  delay = 0.1,
  className = '',
}) => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: delay,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Stagger item for use inside StaggerContainer
 */
interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  className = '',
}) => {
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: ANIMATION_TIMING.MEDIUM,
        ease: ANIMATION_EASING.EASE_OUT,
      },
    },
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
};

/**
 * Animated button with micro-interactions
 */
interface AnimatedButtonProps {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'danger';
  className?: string;
  whileHover?: TargetAndTransition;
  whileTap?: TargetAndTransition;
}

export const AnimatedButton: React.FC<AnimatedButtonProps> = ({
  children,
  onClick,
  disabled = false,
  className = '',
  whileHover = { scale: 1.05 },
  whileTap = { scale: 0.95 },
}) => {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? {} : whileHover}
      whileTap={disabled ? {} : whileTap}
      transition={ANIMATION_EASING.SPRING}
      className={className}
    >
      {children}
    </motion.button>
  );
};

/**
 * Animated timer display
 * Smoothly transitions between number changes
 */
interface AnimatedTimerProps {
  seconds: number | null;
  format?: 'HH:MM:SS' | 'MM:SS' | 'SS';
  className?: string;
}

export const AnimatedTimer: React.FC<AnimatedTimerProps> = ({
  seconds,
  format = 'MM:SS',
  className = '',
}) => {
  const formatTime = (totalSeconds: number): string => {
    if (totalSeconds < 0) return '00:00';

    if (format === 'SS' || totalSeconds < 60) {
      return `${totalSeconds.toString().padStart(2, '0')}`;
    }

    if (format === 'MM:SS' || totalSeconds < 3600) {
      const minutes = Math.floor(totalSeconds / 60);
      const secs = totalSeconds % 60;
      return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const displayText = seconds !== null ? formatTime(seconds) : '--:--';

  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={seconds}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: ANIMATION_TIMING.FAST, ease: ANIMATION_EASING.EASE_OUT }}
        className={className}
      >
        {displayText}
      </motion.span>
    </AnimatePresence>
  );
};

/**
 * Animated loading spinner
 */
interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  className?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  color = '#FD4564',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4',
  };

  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      className={`${sizeClasses[size]} border-t-transparent rounded-full ${className}`}
      style={{ borderColor: color }}
    />
  );
};

/**
 * Animated error message
 * Slides down with bounce effect
 */
interface AnimatedErrorMessageProps {
  message: string;
  className?: string;
}

export const AnimatedErrorMessage: React.FC<AnimatedErrorMessageProps> = ({
  message,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 20,
      }}
      className={className}
    >
      {message}
    </motion.div>
  );
};

/**
 * Fade in animation
 */
interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  duration = ANIMATION_TIMING.MEDIUM,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay, duration, ease: ANIMATION_EASING.EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Slide in animation
 */
interface SlideInProps {
  children: ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right';
  delay?: number;
  duration?: number;
  className?: string;
}

export const SlideIn: React.FC<SlideInProps> = ({
  children,
  direction = 'up',
  delay = 0,
  duration = ANIMATION_TIMING.MEDIUM,
  className = '',
}) => {
  const directions = {
    up: { y: 30, x: 0 },
    down: { y: -30, x: 0 },
    left: { x: 30, y: 0 },
    right: { x: -30, y: 0 },
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directions[direction] }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ delay, duration, ease: ANIMATION_EASING.EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Scale in animation
 */
interface ScaleInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}

export const ScaleIn: React.FC<ScaleInProps> = ({
  children,
  delay = 0,
  duration = ANIMATION_TIMING.MEDIUM,
  className = '',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration, ease: ANIMATION_EASING.EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Pulse animation for status indicators
 */
interface PulseProps {
  children: ReactNode;
  className?: string;
}

export const Pulse: React.FC<PulseProps> = ({ children, className = '' }) => {
  return (
    <motion.div
      animate={{ scale: [1, 1.1, 1] }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

