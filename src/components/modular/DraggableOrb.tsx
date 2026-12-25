"use client";

import { useRef, useState } from "react";

type Position = { x: number; y: number } | null;

export function DraggableOrb() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState<Position>(null);
  const dragOffset = useRef({ x: 0, y: 0 });
  const dragging = useRef(false);

  function handlePointerDown(event: React.PointerEvent<HTMLButtonElement>) {
    const button = buttonRef.current;
    const zone = button?.parentElement;
    if (!button || !zone) return;

    const buttonRect = button.getBoundingClientRect();
    const zoneRect = zone.getBoundingClientRect();

    dragOffset.current = {
      x: event.clientX - buttonRect.left,
      y: event.clientY - buttonRect.top,
    };
    dragging.current = true;
    button.setPointerCapture(event.pointerId);

    if (!position) {
      setPosition({
        x: buttonRect.left - zoneRect.left,
        y: buttonRect.top - zoneRect.top,
      });
    }
  }

  function handlePointerMove(event: React.PointerEvent<HTMLButtonElement>) {
    if (!dragging.current) return;

    const button = buttonRef.current;
    const zone = button?.parentElement;
    if (!button || !zone) return;

    const zoneRect = zone.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();
    const nextX = event.clientX - zoneRect.left - dragOffset.current.x;
    const nextY = event.clientY - zoneRect.top - dragOffset.current.y;

    setPosition({
      x: Math.max(0, Math.min(nextX, zoneRect.width - buttonRect.width)),
      y: Math.max(0, Math.min(nextY, zoneRect.height - buttonRect.height)),
    });
  }

  function stopDragging() {
    dragging.current = false;
  }

  return (
    <button
      ref={buttonRef}
      className="modular-orb"
      type="button"
      aria-label="Přetáhněte značku po panelu"
      style={position ? { left: position.x, top: position.y, right: "auto" } : undefined}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={stopDragging}
      onPointerCancel={stopDragging}
    >
      TN
    </button>
  );
}
