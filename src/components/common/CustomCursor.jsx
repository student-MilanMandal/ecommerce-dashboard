import { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [trailingPos, setTrailingPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target;
      const isInteractive =
        target.closest('button') ||
        target.closest('a') ||
        target.closest('input') ||
        target.closest('select') ||
        target.closest('textarea') ||
        target.closest('label') ||
        target.closest('[role="button"]') ||
        target.closest('.cursor-pointer') ||
        target.closest('.hover-target') ||
        target.closest('.group') ||
        target.closest('[onClick]') ||
        target.tagName === 'BUTTON' ||
        target.tagName === 'A';

      setIsHovered(Boolean(isInteractive));
    };

    const handleMouseDown = () => setIsMouseDown(true);
    const handleMouseUp = () => setIsMouseDown(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  // Smooth lerp for trailing ring
  useEffect(() => {
    let animFrame;
    const follow = () => {
      setTrailingPos((prev) => {
        const dx = pos.x - prev.x;
        const dy = pos.y - prev.y;
        return {
          x: prev.x + dx * 0.25,
          y: prev.y + dy * 0.25,
        };
      });
      animFrame = requestAnimationFrame(follow);
    };
    animFrame = requestAnimationFrame(follow);
    return () => cancelAnimationFrame(animFrame);
  }, [pos]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[999999] overflow-hidden hidden sm:block no-print">
      {/* Sleek Trailing Anchor Ring - Dynamic Light Gold Glow in Dark Mode */}
      <div
        className="fixed top-0 left-0 pointer-events-none transition-transform duration-75 ease-out"
        style={{
          transform: `translate3d(${trailingPos.x}px, ${trailingPos.y}px, 0)`,
        }}
      >
        <div
          className={`relative aspect-square rounded-full border-2 transition-all duration-200 ease-out flex items-center justify-center shrink-0 ${isHovered
            ? 'w-12 h-12 -mt-6 -ml-6 scale-110 border-indigo-600 dark:border-amber-400 bg-indigo-600/10 dark:bg-amber-400/20 shadow-[0_0_20px_rgba(79,70,229,0.4)] dark:shadow-[0_0_25px_rgba(251,191,36,0.7)]'
            : isMouseDown
              ? 'w-6 h-6 -mt-3 -ml-3 scale-90 border-indigo-600 dark:border-amber-400 bg-indigo-600/20 dark:bg-amber-400/30'
              : 'w-7 h-7 -mt-3.5 -ml-3.5 border-indigo-600/80 dark:border-amber-400/80 bg-indigo-600/5 dark:bg-amber-400/5 shadow-sm'
            }`}
        >
          <div
            className={`aspect-square rounded-full shrink-0 transition-all duration-200 ease-out ${isHovered
              ? 'w-0 h-0 opacity-0 scale-0'
              : isMouseDown
                ? 'w-1 h-1 bg-indigo-700 dark:bg-amber-300 opacity-100 scale-90'
                : 'w-1.5 h-1.5 bg-indigo-600 dark:bg-amber-400 opacity-100 scale-100'
              }`}
          />
        </div>
      </div>
    </div>
  );
}
