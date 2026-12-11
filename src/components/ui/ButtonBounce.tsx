"use client";

import { motion } from "motion/react";
import { useButtonClick } from "@/hooks/useButtonClick";
import { cls, getLinkTargetAndRel } from "@/lib/utils";
import type { ButtonProps } from "@/components/ui/Button";

const ButtonBounce = ({ text, variant = "primary", href = "#", onClick, animate = true, animationDelay = 0, className = "", target, rel }: ButtonProps) => {
  const { finalTarget, finalRel } = getLinkTargetAndRel(text, href, target, rel);
  const handleClick = useButtonClick(href, onClick, finalTarget);

  const button = (
    <a
      href={href}
      target={finalTarget}
      rel={finalRel}
      onClick={handleClick}
      className={cls("group flex items-center justify-center h-10 px-6 text-sm rounded cursor-pointer transition-transform duration-300 ease-out md:hover:scale-90 md:hover:-rotate-3", variant === "primary" ? "primary-button text-primary-cta-text" : "secondary-button text-secondary-cta-text", className)}
    >
      <span className="truncate overflow-hidden">
        {[...text].map((char, index) => (
          <span
            key={index}
            className="inline-block transition-transform duration-300 ease-out md:group-hover:-translate-y-[1.25em] md:group-hover:rotate-3"
            style={{ textShadow: "0 1.25em currentColor", whiteSpace: char === " " ? "pre" : undefined }}
          >
            {char}
          </span>
        ))}
      </span>
    </a>
  );

  if (!animate) return button;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: animationDelay, ease: "easeOut" }}
    >
      {button}
    </motion.div>
  );
};

export default ButtonBounce;
