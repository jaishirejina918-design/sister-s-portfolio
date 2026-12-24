import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState('');
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { damping: 28, stiffness: 320, mass: 0.45 });
  const ringY = useSpring(mouseY, { damping: 28, stiffness: 320, mass: 0.45 });

  useEffect(() => {
    const mediaFine = window.matchMedia('(pointer: fine)');
    const mediaMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      const shouldEnable = mediaFine.matches && !mediaMotion.matches;
      setEnabled(shouldEnable);
      document.body.classList.toggle('has-custom-cursor', shouldEnable);
    };

    sync();
    mediaFine.addEventListener('change', sync);
    mediaMotion.addEventListener('change', sync);

    return () => {
      mediaFine.removeEventListener('change', sync);
      mediaMotion.removeEventListener('change', sync);
      document.body.classList.remove('has-custom-cursor');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const labelled = target?.closest<HTMLElement>('[data-cursor-label]');
      if (labelled) {
        setCursorLabel(labelled.dataset.cursorLabel || '');
        setIsHoveringInteractive(true);
        return;
      }

      const interactive = target?.closest('a, button, [role="button"], input, textarea');
      setCursorLabel('');
      setIsHoveringInteractive(Boolean(interactive));
    };

    const handleLeave = () => {
      setVisible(false);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const hasLabel = Boolean(cursorLabel);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          width: hasLabel ? 68 : isHoveringInteractive ? 40 : 28,
          height: hasLabel ? 68 : isHoveringInteractive ? 40 : 28,
          backgroundColor: hasLabel ? 'rgba(199, 67, 53, 0.94)' : 'rgba(199, 67, 53, 0)',
          borderColor: hasLabel ? 'rgba(199, 67, 53, 1)' : 'rgba(199, 67, 53, 0.7)',
        }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border"
      >
        {hasLabel && (
          <span className="text-[11px] font-medium tracking-wide text-[#F4EFE5] whitespace-nowrap">
            {cursorLabel}
          </span>
        )}
      </motion.div>

      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible && !hasLabel ? 1 : 0,
          scale: isHoveringInteractive ? 0.65 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#C74335]"
      />
    </div>
  );
}
