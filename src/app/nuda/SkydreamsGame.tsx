"use client";

import { useEffect, useRef } from "react";
import styles from "./page.module.css";

type TrackRow = boolean[];

export function SkydreamsGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const cameraInFront = 3;
    const focalLength = 0.7;
    let animationFrame = 0;
    let disposed = false;

    let x = 0;
    let y = 0;
    let z = 0;
    let verticalVelocity = 0;
    let trackGap = 0;
    let jumpForce = 0;
    let trackStartX = 3;
    let trackWidth = 3;
    let pointerX = window.innerWidth / 2;
    let pointerMode = false;
    let pointerJustPressed = false;
    let trackRows: TrackRow[] = [];
    const keys: Record<string, boolean> = {};

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const setColor = (hue: number, saturation: number, lightness: number, alpha = 1) => {
      context.fillStyle = `hsl(${hue} ${saturation}% ${lightness}% / ${alpha})`;
    };

    const project = (pointX: number, pointY: number, depth: number) => [
      canvas.width / 2 +
        (pointX - x + ((depth - cameraInFront) ** 2 / 50) * Math.cos((z + depth) / 49)) *
          canvas.height *
          focalLength /
          depth,
      canvas.height / 2 -
        (pointY - 2 + (depth * depth) / 50) * canvas.height * focalLength / depth,
      canvas.height * focalLength / depth,
    ] as const;

    const reset = () => {
      x = y = z = verticalVelocity = trackGap = 0;
      trackStartX = trackWidth = 3;
      trackRows = [];
    };

    const draw = () => {
      for (let index = 500; index--;) {
        setColor(170 + index / 9 + z, 70, 70 - index / 9);
        context.fillRect(0, canvas.height * index / 500, canvas.width, canvas.height / 250);

        setColor(0, 0, 99);
        const starSize = (index % 4) * canvas.height / 500;
        context.fillRect(
          (index * index + z * index / 99) % canvas.width,
          index ** 3.3 % canvas.height,
          starSize,
          starSize,
        );
      }

      for (let row = (z + 40) | 0; row > z; row--) {
        for (let index = trackRows.length; index <= row;) {
          if (trackGap < -8 && Math.random() < Math.min(0.2, index / 10_000)) {
            trackGap = 2 + Math.min(4, index / 400);
          }

          if (Math.random() < 0.1) {
            trackWidth = (2 + Math.random() * 3) | 0;
            trackStartX = Math.max(
              0,
              Math.min(7 - trackWidth, (trackStartX - 2 + Math.random() * 5) | 0),
            );
          }
          trackGap--;

          const tiles: TrackRow = [];
          trackRows[index++] = tiles;
          for (let column = 7; column--;) {
            tiles[column] = Boolean(
              index < 35 ||
                Math.random() > 0.9 ||
                (trackGap < 0 &&
                  trackStartX <= column &&
                  column < trackStartX + trackWidth &&
                  Math.random() > Math.min(0.2, z / 10_000)),
            );
          }
        }

        for (let layer = 2; layer--;) {
          for (let column = 7; column--;) {
            if (!trackRows[row]?.[column]) continue;

            const [ax, ay] = project(column - 3.5, 0, row - z);
            const [bx, by] = project(column - 2.5, 0, row - z);
            const [ex, ey] = project(column - 3.5, 0, row - z + 1);
            const [fx, fy] = project(column - 2.5, 0, row - z + 1);

            if (layer) {
              setColor(99 + (row >> 7) * 70, 60, 30 + ((row + column) & 1) * 9);
              context.fillRect(ex, ey, fx - ex, (40 - row + z) / 30 * canvas.height);
            } else {
              setColor(99 + (row >> 7) * 70, 60, 9 + ((row + column) & 1) * 5);
              context.fillRect(ax, ay, bx - ax, (40 - row + z) / 30 * canvas.height);

              setColor(99 + (row >> 7) * 70, 60, 60 + ((row + column) & 1) * 30);
              context.beginPath();
              context.moveTo(ax, ay);
              context.lineTo(bx, by);
              context.lineTo(fx, fy);
              context.lineTo(ex, ey);
              context.fill();
            }
          }
        }
      }

      const currentRow = trackRows[(z + cameraInFront) | 0];
      if (y >= 0 && currentRow?.[Math.round(x + 3)]) {
        setColor(0, 0, 0, 0.5);
        const [shadowX, shadowY, shadowSize] = project(x, 0, cameraInFront);
        context.beginPath();
        context.ellipse(shadowX, shadowY, shadowSize / 4, shadowSize / 9, 0, 0, 9);
        context.fill();
      }

      for (let index = 99; index--;) {
        setColor(z / 9 - index / 3, 90, 99 - index * 0.7);
        const [playerX, playerY, playerSize] = project(
          x + 0.1 - index / 1_000,
          y + 0.35 - index / 1_000,
          cameraInFront,
        );
        context.beginPath();
        context.ellipse(
          playerX,
          playerY,
          index * playerSize / 300,
          index * playerSize / 300,
          0,
          0,
          9,
        );
        context.fill();
      }

      if (y > -4) {
        if (pointerMode) {
          x += pointerX / canvas.width / 2 - 0.25;
        } else {
          if (keys.d || keys.ArrowRight) x += 0.1;
          if (keys.a || keys.ArrowLeft) x -= 0.1;
        }

        verticalVelocity -= 0.006;
        y += verticalVelocity;
        z += Math.min(0.5, 0.2 + z / 5_000);

        const landingRow = trackRows[(z + cameraInFront) | 0];
        if (y < 0 && y > -0.3 && landingRow?.[Math.round(x + 3)]) {
          y = verticalVelocity = jumpForce;
          if (navigator.maxTouchPoints > 0) jumpForce = 0;
        }
      } else if (pointerJustPressed) {
        reset();
      }

      pointerJustPressed = false;
    };

    let previousTime = 0;
    let bufferedTime = 0;
    const animate = (time = 0) => {
      if (disposed) return;
      animationFrame = requestAnimationFrame(animate);
      bufferedTime = Math.min(bufferedTime + time - previousTime, 50);
      previousTime = time;
      for (; bufferedTime >= 0; bufferedTime -= 1_000 / 60) draw();
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
    };
    const handlePointerDown = () => {
      jumpForce = 0.1;
      pointerJustPressed = true;
      pointerMode = true;
      canvas.focus();
    };
    const handlePointerUp = () => {
      jumpForce = 0;
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if ([" ", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) {
        event.preventDefault();
      }
      pointerMode = false;
      keys[event.key] = true;
      if (event.key.toLowerCase() === "r") reset();
      if (event.key === " " || event.key === "ArrowUp" || event.key.toLowerCase() === "w") {
        jumpForce = 0.1;
        pointerJustPressed = true;
      }
    };
    const handleKeyUp = (event: KeyboardEvent) => {
      keys[event.key] = false;
      if (event.key === " " || event.key === "ArrowUp" || event.key.toLowerCase() === "w") {
        jumpForce = 0;
      }
    };

    resize();
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("keydown", handleKeyDown, { passive: false });
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("resize", resize);
    animationFrame = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(animationFrame);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={styles.canvas}
      tabIndex={0}
      aria-label="Skydreams — nekonečný závod v oblacích"
    />
  );
}
