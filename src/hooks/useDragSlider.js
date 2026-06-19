import { useCallback, useEffect, useRef, useState } from "react";
import { clamp } from "../utils/format";

/**
 * Drives a 0–100 slider value off vertical (or horizontal) drag,
 * inside the bounds of a container ref.
 *
 * @param {Object} options
 * @param {"vertical"|"horizontal"} options.axis - drag axis
 * @param {number} options.initial - initial percentage (0–100)
 */
export function useDragSlider({ axis = "vertical", initial = 0 } = {}) {
  const [pct, setPct] = useState(initial);
  const containerRef = useRef(null);
  const dragging = useRef(false);

  const calcPct = useCallback(
    (clientPos) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const raw =
        axis === "vertical"
          ? ((clientPos - rect.top) / rect.height) * 100
          : ((clientPos - rect.left) / rect.width) * 100;
      setPct(clamp(raw, 0, 100));
    },
    [axis]
  );

  const startDrag = useCallback(
    (clientPos) => {
      dragging.current = true;
      if (clientPos !== undefined) calcPct(clientPos);
    },
    [calcPct]
  );

  useEffect(() => {
    const pos = (e) => (axis === "vertical" ? e.clientY : e.clientX);
    const touchPos = (e) =>
      axis === "vertical" ? e.touches[0].clientY : e.touches[0].clientX;

    const onMove = (e) => dragging.current && calcPct(pos(e));
    const onTouchMove = (e) => dragging.current && calcPct(touchPos(e));
    const onUp = () => {
      dragging.current = false;
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchmove", onTouchMove);
    window.addEventListener("touchend", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onUp);
    };
  }, [axis, calcPct]);

  return { pct, setPct, containerRef, startDrag };
}
