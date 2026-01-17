import React from "react";
import {motion, Transition} from "framer-motion";

interface AnimationProps {
  children: React.ReactNode;
  koef?: number;
  type?: "text" | "img";
  isArrow?: boolean;
}

export const Animation: React.FC<AnimationProps> = ({
                                                      children,
                                                      isArrow = false,
                                                      koef = 0,
                                                      type = "text",
                                                    }) => {
  const baseDelay = 0.3;

  const getAnimationConfig = () => {
    if (type === "text") {
      return {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        transition: {
          delay: baseDelay * koef,
          duration: 0.5,
          ease: "easeOut" as const
        }
      };
    } else {
      return {
        initial: {
          x: "100vw",
          opacity: isArrow ? 0 : 1
        },
        animate: {
          x: 0,
          opacity: 1
        },
        transition: {
          delay: baseDelay * koef,
          x: {
            duration: 0.3 * koef,
            ease: "easeOut" as const
          },
          opacity: {
            duration: isArrow ? 2 : 0.3,
            ease: "easeInOut" as const
          }
        } as Transition
      };
    }
  };

  const config = getAnimationConfig();

  return (
    <motion.div
      initial={config.initial}
      animate={config.animate}
      transition={config.transition}
    >
      {children}
    </motion.div>
  );
};