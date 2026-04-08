"use client";

import { useEffect, useRef } from "react";

const FRAME_COUNT = 240;
const FRAME_PATH = (index) =>
  `/sequence/ezgif-frame-${String(index + 1).padStart(3, "0")}.jpg`;

function drawFrame(ctx, canvas, image) {
  if (!ctx || !canvas || !image) return;

  const canvasRatio = canvas.width / canvas.height;
  const imageRatio = image.width / image.height;

  let drawWidth = canvas.width;
  let drawHeight = canvas.height;
  let x = 0;
  let y = 0;

  if (imageRatio > canvasRatio) {
    drawWidth = canvas.width;
    drawHeight = drawWidth / imageRatio;
    y = (canvas.height - drawHeight) / 2;
  } else {
    drawHeight = canvas.height;
    drawWidth = drawHeight * imageRatio;
    x = (canvas.width - drawWidth) / 2;
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#050505";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(image, x, y, drawWidth, drawHeight);
}

export default function SequenceCanvas({ progress }) {
  const canvasRef = useRef(null);
  const frameCacheRef = useRef([]);
  const rafRef = useRef(null);
  const targetProgressRef = useRef(progress);
  const renderedProgressRef = useRef(0);
  const hasLoadedInitialFrameRef = useRef(false);

  useEffect(() => {
    targetProgressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d", { alpha: false });
    if (!context) return;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;

      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.max(0, Math.round(renderedProgressRef.current * (FRAME_COUNT - 1)))
      );
      drawFrame(context, canvas, frameCacheRef.current[frameIndex]);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const frames = Array.from({ length: FRAME_COUNT }, (_, index) => {
      const image = new Image();
      image.src = FRAME_PATH(index);
      image.decoding = "async";
      image.onload = () => {
        if (index === 0 && !hasLoadedInitialFrameRef.current) {
          hasLoadedInitialFrameRef.current = true;
          renderedProgressRef.current = targetProgressRef.current;
          drawFrame(context, canvas, image);
        }
      };
      return image;
    });

    frameCacheRef.current = frames;

    const tick = () => {
      const target = targetProgressRef.current;
      const current = renderedProgressRef.current;
      const next = current + (target - current) * 0.04;

      renderedProgressRef.current = Math.abs(target - next) < 0.0008 ? target : next;

      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.max(0, Math.round(renderedProgressRef.current * (FRAME_COUNT - 1)))
      );

      drawFrame(context, canvas, frameCacheRef.current[frameIndex]);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [progress]);

  return <canvas ref={canvasRef} className="sequenceCanvas" aria-hidden="true" />;
}
