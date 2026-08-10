"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/utils/cn";
import { X } from "@/components/icons/icons";

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  side?: "left" | "right" | "bottom";
  title?: string;
  className?: string;
}

const align = {
  left: "left-0 top-0 h-full w-full max-w-md border-r border-border",
  right: "right-0 top-0 h-full w-full max-w-md border-l border-border",
  bottom: "bottom-0 left-0 w-full max-h-[85vh] border-t border-border rounded-t-xl",
};

export function Drawer({ open, onClose, children, side = "right", title, className }: DrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true">
          <motion.button
            type="button"
            aria-label="Close panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 cursor-default bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.aside
            initial={side === "bottom" ? { y: "100%" } : { x: side === "left" ? "-100%" : "100%" }}
            animate={side === "bottom" ? { y: 0 } : { x: 0 }}
            exit={side === "bottom" ? { y: "100%" } : { x: side === "left" ? "-100%" : "100%" }}
            transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
            className={cn("fixed flex flex-col bg-surface shadow-modal", align[side], className)}
            aria-label={title}
          >
            {title && (
              <div className="flex items-center justify-between border-b border-border px-5 py-4">
                <h2 className="mb-0 font-display !text-lg !font-semibold text-ink">{title}</h2>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="flex h-9 w-9 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-muted hover:text-ink"
                >
                  <X size={18} />
                </button>
              </div>
            )}
            {children}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}