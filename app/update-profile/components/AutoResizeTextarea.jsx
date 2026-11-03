"use client";
import { useEffect, useRef } from "react";

export default function AutoResizeTextarea({
  value,
  onChange,
  className = "",
  ...props
}) {
  const ref = useRef(null);

  const resize = () => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  };

  useEffect(() => {
    resize();
  }, [value]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <textarea
      ref={ref}
      rows={1}
      value={value}
      onChange={(e) => {
        // Strip raw newlines so items stay clean single-entry text while visually wrapping
        const cleaned = e.target.value.replace(/[\r\n]+/g, " ");
        if (cleaned !== e.target.value) {
          e.target.value = cleaned;
        }
        onChange?.(e);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.preventDefault();
        }
        props.onKeyDown?.(e);
      }}
      className={`resize-none overflow-hidden break-words leading-snug ${className}`}
      {...props}
    />
  );
}
