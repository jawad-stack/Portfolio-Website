"use client";

import { createContext, useContext, HTMLAttributes } from "react";
import { motion, HTMLMotionProps } from "framer-motion";

const FadeInStaggerContext = createContext(false);

type FadeInProps = HTMLMotionProps<"div"> & {
  immediate?: boolean;
};

export function FadeIn({ immediate = false, ...props }: FadeInProps) {
  useContext(FadeInStaggerContext);

  if (immediate) {
    return <div {...(props as HTMLAttributes<HTMLDivElement>)} />;
  }

  return (
    <motion.div
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -100px" }}
      transition={{ duration: 0.4 }}
      {...props}
    />
  );
}

type FadeInStaggerProps = HTMLAttributes<HTMLDivElement> & {
  faster?: boolean;
};

export function FadeInStagger({ faster = false, ...props }: FadeInStaggerProps) {
  void faster;
  return (
    <FadeInStaggerContext.Provider value={true}>
      <div {...props} />
    </FadeInStaggerContext.Provider>
  );
}
