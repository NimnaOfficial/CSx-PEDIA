"use client";

import { useEffect, useState, memo } from 'react';

interface LiveClockProps {
  className?: string;
  separatorClassName?: string;
  style?: React.CSSProperties;
}

/**
 * Isolated 1-second telemetry clock.
 * Prevents full-page and 3D WebGL Canvas re-renders every second.
 */
function LiveClockInner({ className = '', separatorClassName = 'text-slate-500', style }: LiveClockProps) {
  const [timeState, setTimeState] = useState({ time: '', date: '' });

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeState({
        time: now.toLocaleTimeString('en-US', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }),
        date: now.toLocaleDateString('en-US', {
          month: 'short',
          day: '2-digit',
          year: 'numeric',
        }),
      });
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className={`font-mono tabular-nums ${className}`} style={style}>
      {timeState.date} <span className={separatorClassName}>|</span> {timeState.time}
    </span>
  );
}

const LiveClock = memo(LiveClockInner);
export default LiveClock;
