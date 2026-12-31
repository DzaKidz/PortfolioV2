"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { GlassLens } from "./liquid-glass/glass-lens";
import styles from "./DraggablePills.module.css";

type Props = {
  label: string;
  className: string;
  selected: number;
  onSelect: (index: number) => void;
  children: ReactNode;
  vertical?: boolean;
};

export default function DraggablePills({
  label,
  className,
  selected,
  onSelect,
  children,
  vertical = false,
}: Props) {
  const press = useRef<{ id: number; start: number; dragged: boolean } | null>(null);

  const axis = (event: PointerEvent<HTMLDivElement>) =>
    vertical ? event.clientY : event.clientX;

  function start(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || !event.isPrimary) return;
    const option = (event.target as Element).closest<HTMLElement>('[role="tab"]');
    if (!option) return;
    option.setPointerCapture(event.pointerId);
    press.current = { id: event.pointerId, start: axis(event), dragged: false };
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const drag = press.current;
    if (!drag || drag.id !== event.pointerId || drag.dragged) return;
    drag.dragged = Math.abs(axis(event) - drag.start) >= 4;
  }

  function release(event: PointerEvent<HTMLDivElement>) {
    const drag = press.current;
    if (!drag || drag.id !== event.pointerId || !drag.dragged) return;
    // A native pointer release also works when WebGL or motion is disabled.
    const items = event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]');
    let nearest = selected;
    let distance = Infinity;
    items.forEach((item, i) => {
      const box = item.getBoundingClientRect();
      const delta = vertical
        ? Math.abs(event.clientY - box.top - box.height / 2)
        : Math.abs(event.clientX - box.left - box.width / 2);
      if (delta < distance) {
        nearest = i;
        distance = delta;
      }
    });
    onSelect(nearest);
  }

  return (
    <div
      role="tablist"
      aria-label={label}
      aria-orientation={vertical ? "vertical" : "horizontal"}
      data-glass-host=""
      className={`${styles.group} ${className}`}
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={release}
      onPointerCancel={() => { press.current = null; }}
      onClickCapture={(event) => {
        // GlassLens clicks the target on release. Keep a drag separate from link activation.
        if (press.current?.dragged && (event.detail > 0 || !event.isTrusted)) {
          event.preventDefault();
          event.stopPropagation();
        }
      }}
      onKeyDown={(event) => {
        press.current = null;
        const previous = vertical ? "ArrowUp" : "ArrowLeft";
        const forward = vertical ? "ArrowDown" : "ArrowRight";
        const keys = [previous, forward, "Home", "End"];
        if (!keys.includes(event.key)) return;
        const items = event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]');
        const from = Array.from(items).indexOf(event.target as HTMLElement);
        const offset = event.key === forward ? 1 : -1;
        let next = (from + offset + items.length) % items.length;
        if (event.key === "Home") next = 0;
        if (event.key === "End") next = items.length - 1;
        event.preventDefault();
        items[next].focus();
      }}
    >
      <GlassLens
        value={selected < 0 ? null : String(selected)}
        orientation={vertical ? "vertical" : "horizontal"}
        surface="liquid"
      />
      {children}
    </div>
  );
}
