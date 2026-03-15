import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    const onHover = () => setHovering(true);
    const onLeave = () => setHovering(false);

    window.addEventListener('mousemove', move);
    document.querySelectorAll('button, a, .cursor-hover').forEach((el) => {
      el.addEventListener('mouseenter', onHover);
      el.addEventListener('mouseleave', onLeave);
    });

    return () => {
      window.removeEventListener('mousemove', move);
      document.querySelectorAll('button, a, .cursor-hover').forEach((el) => {
        el.removeEventListener('mouseenter', onHover);
        el.removeEventListener('mouseleave', onLeave);
      });
    };
  }, []);

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-[9999]"
      animate={{ x: position.x - 8, y: position.y - 8, scale: hovering ? 1.6 : 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      <div className="h-4 w-4 rounded-full border border-indigo-300 bg-indigo-300/60 shadow-lg" />
    </motion.div>
  );
}
