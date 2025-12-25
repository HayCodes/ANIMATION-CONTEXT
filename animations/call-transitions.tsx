"use client";

import React, { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CallFlowState } from "@/types/call-flow";

interface CallTransitionProps {
  state: CallFlowState;
  children: ReactNode;
  className?: string;
}

// Transition variants for different states
const transitionVariants = {
  loading: {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 1.1 },
    transition: { duration: 0.3, ease: "easeInOut" },
  },
  unlock: {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -50 },
    transition: { duration: 0.2, ease: "easeInOut" },
  },
  waiting: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
    transition: { duration: 0.3, ease: "easeInOut" },
  },
  live: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 0.2, ease: "easeInOut" },
  },
  ending: {
    initial: { opacity: 1 },
    animate: { opacity: 1 },
    exit: { opacity: 0, scale: 0.9 },
    transition: { duration: 0.3, ease: "easeInOut" },
  },
  ended: {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -30 },
    transition: { duration: 0.4, ease: "easeInOut" },
  },
  call_completed: {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -30 },
    transition: { duration: 0.4, ease: "easeInOut" },
  },
  user_left: {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -30 },
    transition: { duration: 0.4, ease: "easeInOut" },
  },
  error: {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.9 },
    transition: { duration: 0.3, ease: "easeInOut" },
  },
  expired: {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.9 },
    transition: { duration: 0.3, ease: "easeInOut" },
  },
  session_expired: {
    initial: { opacity: 0, scale: 0.9 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.9 },
    transition: { duration: 0.3, ease: "easeInOut" },
  },
};

export const CallTransition: React.FC<CallTransitionProps> = ({
  state,
  children,
  className = "",
}) => {
  const variant = transitionVariants[state] || transitionVariants.loading;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={state}
        initial={variant.initial}
        animate={variant.animate}
        exit={variant.exit}
        transition={{ ...variant.transition, ease: ["easeInOut"] }}
        className={`w-full h-full ${className}`}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

// Loading skeleton component
export const CallLoadingSkeleton: React.FC = () => (
  <div className="min-h-screen bg-black flex items-center justify-center w-full">
    <div className="text-center space-y-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="w-12 h-12 border-4 border-[#FD4564] border-t-transparent rounded-full mx-auto"
      />
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-white/80 text-lg font-medium"
      >
        Loading call...
      </motion.p>
    </div>
  </div>
);

// Transition wrapper with state-based styling
interface StateTransitionWrapperProps {
  state: CallFlowState;
  children: ReactNode;
}

export const StateTransitionWrapper: React.FC<StateTransitionWrapperProps> = ({
  state,
  children,
}) => {
  const getStateStyles = () => {
    switch (state) {
      case CallFlowState.LOADING:
        return "bg-black";
      case CallFlowState.UNLOCK:
        return "bg-gradient-to-br from-[#fdfbfb] to-[#f8f6f6]";
      case CallFlowState.WAITING:
        return "bg-gradient-to-br from-[#fdfbfb] to-[#f8f6f6]";
      case CallFlowState.LIVE:
        return "bg-black";
      case CallFlowState.ENDING:
        return "bg-black";
      case CallFlowState.ENDED:
        return "bg-gradient-to-br from-[#fdfbfb] to-[#f8f6f6]";
      case CallFlowState.CALL_COMPLETED:
        return "bg-gradient-to-br from-[#fdfbfb] to-[#f8f6f6]";
      case CallFlowState.USER_LEFT:
        return "bg-gradient-to-br from-[#fdfbfb] to-[#f8f6f6]";
      case CallFlowState.ERROR:
      case CallFlowState.EXPIRED:
      case CallFlowState.SESSION_EXPIRED:
        return "bg-black";
      default:
        return "bg-black";
    }
  };

  return (
    <motion.div
      layout
      className={`min-h-screen w-full transition-all duration-300 ${getStateStyles()}`}
    >
      <CallTransition state={state}>{children}</CallTransition>
    </motion.div>
  );
};
