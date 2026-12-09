import { useEffect, useRef, useState } from "react";

/**
 * Types `text` out one character at a time.
 *
 * The full text is always laid out invisibly (`.typing-ghost`) so the
 * surrounding section keeps its final height from the first frame — the
 * typed characters are drawn in an absolutely positioned layer on top,
 * which means nothing around the text shifts while it writes.
 *
 * `start` lets a parent hold this back until an earlier effect finishes,
 * and `onDone` fires once when the last character has been written.
 */
export function TypingText({
  text,
  speed = 22,
  start = true,
  onDone,
}: {
  text: string;
  speed?: number;
  start?: boolean;
  onDone?: () => void;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);
  const [visible, setVisible] = useState(false);
  const fired = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setCount(text.length);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [text]);

  useEffect(() => {
    if (!visible || !start || count >= text.length) return;
    const t = setTimeout(() => setCount((c) => c + 1), speed);
    return () => clearTimeout(t);
  }, [visible, start, count, text, speed]);

  const done = count >= text.length;

  useEffect(() => {
    if (done && !fired.current) {
      fired.current = true;
      onDone?.();
    }
  }, [done, onDone]);

  return (
    <span ref={ref} className="typing-text" aria-label={text}>
      <span aria-hidden="true" className="typing-ghost">
        {text}
      </span>
      <span aria-hidden="true" className="typing-live">
        {text.slice(0, count)}
        <span className={done ? "typing-caret is-done" : "typing-caret"} />
      </span>
    </span>
  );
}
