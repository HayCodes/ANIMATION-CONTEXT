import { AnimatePresence, motion } from "framer-motion";
import { FC, ReactNode, useState } from "react";

interface AnimateButtonProps {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className: string;
}

// Shimmer effect button
const ShimmerButton: FC<AnimateButtonProps> = ({
  children,
  onClick,
  disabled = false,
  className = "",
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden px-6 py-3 rounded-full hover:cursor-pointer font-medium transition-all duration-300 ${
        disabled
          ? "opacity-50 cursor-not-allowed bg-gray-300"
          : "bg-gradient-accent hover:bg-accent-hover text-white shadow-lg hover:shadow-xl"
      } ${className}`}
      animate={{ scale: isHovered && !disabled ? 1.02 : 1 }}
      transition={{ duration: 0.2 }}
    >
      <span className="relative z-10 flex gap-5 justify-center">
        {children}
      </span>
      <AnimatePresence>
        {isHovered && !disabled && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
            initial={{ x: "-100%", skewX: -20 }}
            animate={{ x: "100%" }}
            exit={{ x: "200%" }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          />
        )}
      </AnimatePresence>
    </motion.button>
  );
};

// Fill Button (left to right)
const FillButton: FC<AnimateButtonProps> = ({
  children,
  onClick,
  disabled = false,
  className = "",
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden px-6 py-3 rounded-full hover:cursor-pointer font-medium border-2 transition-all duration-300 ${
        disabled
          ? "opacity-50 cursor-not-allowed border-gray-300 text-gray-400"
          : "text-gray-600 hover:text-white shadow-lg hover:shadow-xl"
      } ${className}`}
      animate={{ scale: isHovered && !disabled ? 1.02 : 1 }}
      transition={{ duration: 0.2 }}
    >
      <span className="relative z-10 flex gap-5 justify-center">
        {children}
      </span>
      <motion.div
        className="absolute inset-0 bg-gradient-accent"
        animate={{
          x: isHovered && !disabled ? "0%" : "-100%",
        }}
        initial={{
          width: "0px",
          height: "0px",
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      />
    </motion.button>
  );
};

// Center Fill Button
const CenterFillButton: FC<AnimateButtonProps> = ({
  children,
  onClick,
  disabled = false,
  className = "",
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden px-6 py-3 rounded-full hover:cursor-pointer font-medium border-2 transition-all duration-300 ${
        disabled
          ? "opacity-50 cursor-not-allowed border-gray-300 text-gray-400"
          : "text-gray-600 hover:text-white shadow-lg hover:shadow-xl"
      } ${className}`}
      animate={{ scale: isHovered && !disabled ? 1.02 : 1 }}
      transition={{ duration: 0.2 }}
    >
      <span className="relative z-10 flex justify-center gap-5">
        {children}
      </span>
      <motion.div
        className="absolute inset-0 bg-gradient-accent"
        animate={{
          scaleX: isHovered && !disabled ? 1 : 0,
        }}
        initial={{
          width: "0px",
          height: "0px",
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      />
    </motion.button>
  );
};

// Ripple Button
const RippleButton: FC<AnimateButtonProps> = ({
  children,
  onClick,
  disabled = false,
  className = "",
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden px-6 py-3 rounded-full hover:cursor-pointer font-medium transition-all duration-300 ${
        disabled
          ? "opacity-50 cursor-not-allowed bg-gray-300"
          : "shadow-lg hover:shadow-xl"
      } ${className}`}
      animate={{ scale: isHovered && !disabled ? 1.02 : 1 }}
      transition={{ duration: 0.1 }}
    >
      <span className="relative z-10 flex gap-5 justify-center">
        {children}
      </span>
      <motion.div
        className="absolute inset-0 rounded-full bg-white"
        style={{
          left: "50%",
          top: "50%",
          x: "-50%",
          y: "-50%",
          transformOrigin: "bottom center",
        }}
        initial={{
          width: "0px",
          height: "0px",
        }}
        animate={{
          width: isHovered && !disabled ? "450px" : "0px",
          height: isHovered && !disabled ? "450px" : "0px",
        }}
        transition={{
          duration: 0.2,
          ease: "easeOut",
        }}
      />
    </motion.button>
  );
};

// Gradient Shimmer Button
const GradientShimmerButton: FC<AnimateButtonProps> = ({
  children,
  onClick,
  disabled = false,
  className = "",
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden px-6 py-3 rounded-full hover:cursor-pointer font-medium transition-all duration-300 ${
        disabled
          ? "opacity-50 cursor-not-allowed bg-gray-300"
          : "bg-gradient-accent text-white shadow-lg hover:shadow-xl"
      } ${className}`}
      animate={{ scale: isHovered && !disabled ? 1.02 : 1 }}
      transition={{ duration: 0.2 }}
    >
      <span className="relative z-10 flex justify-center gap-5">
        {children}
      </span>
      <AnimatePresence>
        {isHovered && !disabled && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"
            initial={{ x: "-100%", skewX: -20 }}
            animate={{ x: "100%" }}
            exit={{ x: "200%" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />
        )}
      </AnimatePresence>
    </motion.button>
  );
};

// Pulse Button (bonus effect)
const PulseButton: FC<AnimateButtonProps> = ({
  children,
  onClick,
  disabled = false,
  className = "",
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden px-6 py-3 rounded-full hover:cursor-pointer font-medium transition-all duration-300 ${
        disabled
          ? "opacity-50 cursor-not-allowed bg-gray-300"
          : "bg-gradient-accent hover:bg-accent-hover text-white shadow-lg hover:shadow-xl"
      } ${className}`}
    >
      <motion.span
        className="relative z-10"
        animate={{
          scale: isHovered && !disabled ? [1, 1.1, 1] : 1,
        }}
        initial={{
          width: "0px",
          height: "0px",
        }}
        transition={{
          duration: 0.6,
          repeat: isHovered && !disabled ? Infinity : 0,
          ease: "easeInOut",
        }}
      >
        <span className="flex z-10 gap-5 justify-center">{children}</span>
      </motion.span>
      <motion.div
        className="absolute inset-0 bg-yellow-400"
        animate={{
          opacity: isHovered && !disabled ? [0.3, 0.6, 0.3] : 0,
        }}
        initial={{
          width: "0px",
          height: "0px",
        }}
        transition={{
          duration: 1,
          repeat: isHovered && !disabled ? Infinity : 0,
          ease: "easeInOut",
        }}
      />
    </motion.button>
  );
};

// Add to your existing Animate export
export const AnimateButton = {
  Shimmer: ShimmerButton,
  Fill: FillButton,
  CenterFill: CenterFillButton,
  Ripple: RippleButton,
  GradientShimmer: GradientShimmerButton,
  Pulse: PulseButton,
};
