import { motion } from 'framer-motion';

type ScrollIndicatorProps = {
  visible?: boolean;
};

export function ScrollIndicator({ visible = true }: ScrollIndicatorProps) {
  if (!visible) return null;

  return (
    <motion.div
      className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.6 }}
      aria-hidden
    >
      <span className="font-ui text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-white/50">
        Scroll
      </span>
      <motion.div
        className="h-10 w-[1px] bg-gradient-to-b from-brand-light/80 to-transparent"
        animate={{ scaleY: [1, 0.6, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.div>
  );
}
