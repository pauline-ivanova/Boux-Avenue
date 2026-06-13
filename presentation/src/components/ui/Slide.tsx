"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export const FadeIn = ({ children }: { children: ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    className="w-full min-h-0 max-h-full flex flex-col justify-center"
  >
    {children}
  </motion.div>
);

export const Slide = ({ id, children }: { id: string; children: ReactNode }) => (
  <section
    id={id}
    className="w-full h-[100dvh] snap-start snap-always shrink-0 flex flex-col relative pt-[72px] box-border overflow-hidden"
  >
    <div className="slide-inner w-full max-w-5xl mx-auto px-6 lg:px-12 py-2 md:py-3 flex-1 min-h-0 flex flex-col justify-center overflow-y-auto overflow-x-hidden overscroll-contain">
      {children}
    </div>
  </section>
);
