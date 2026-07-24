import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";

export function BottomSheet({
  open,
  onClose,
  children,
  title,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            className="absolute inset-0 z-40 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />
          <motion.div
            key="sheet"
            className="absolute bottom-0 left-0 right-0 z-50 rounded-t-[28px] pt-2 pb-8"
            style={{
              background: "linear-gradient(180deg, #1E1F29 0%, #14151C 100%)",
              boxShadow: "0 -30px 60px rgba(0,0,0,0.5)",
            }}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
          >
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/20" />
            {title && (
              <div className="px-6 pb-2 font-display text-[26px] leading-tight">{title}</div>
            )}
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
