"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent, TouchEvent } from "react";

type PipePair = {
  x: number;
  gapY: number;
  passed: boolean;
};

const GAME_WIDTH = 360;
const GAME_HEIGHT = 560;
const BIRD_X = 92;
const BIRD_SIZE = 34;
const BIRD_HITBOX_SIZE = 30;
const BIRD_HITBOX_DEBUG = false;
const BIRD_HITBOX_DEBUG_RADIUS = 10;
const GRAVITY = 0.25;
const FLAP_FORCE = -5.1;
const PIPE_WIDTH = 62;
const PIPE_RENDER_WIDTH = PIPE_WIDTH + 16;
const PIPE_RENDER_X_OFFSET = -10;
const PIPE_COLLISION_WIDTH = 46;
const PIPE_GAP_COLLISION_PADDING = 0;
const PIPE_HITBOX_DEBUG = false;
const PIPE_HITBOX_DEBUG_RADIUS = 32;
const GAP_HEIGHT = 168;
const PIPE_SPEED = 1.9;
const PIPE_INTERVAL = 1750;
const SPRITE_PATH = "/sprites/elote.png";
const CLOUD_PATH = "/sprites/cloud.png";
const BIRD_DOWN_PATH = "/sprites/pollito1.png";
const BIRD_UP_PATH = "/sprites/pollito2.png";
const CLOUD_SPEED = 0.45;
const CLOUD_DRAW_WIDTH = 150;
const CLOUD_DRAW_HEIGHT = 100;
const CLOUD_MIN_SPACING = 5;
const CLOUD_MAX_SPACING = 170;
const CLOUD_COUNT = 5;
const CLOUD_MIN_Y = 24;
const CLOUD_MAX_Y = 260;
const BEST_SCORE_SESSION_KEY = "pollis-best-score";

const stripDarkBackground = (canvas: HTMLCanvasElement) => {
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return;
  }

  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const { data } = imageData;
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    if (r < 28 && g < 28 && b < 28) {
      data[i + 3] = 0;
    }
  }
  ctx.putImageData(imageData, 0, 0);
};

const cropToOpaqueBounds = (sourceCanvas: HTMLCanvasElement): HTMLCanvasElement => {
  const sourceCtx = sourceCanvas.getContext("2d");
  if (!sourceCtx) {
    return sourceCanvas;
  }

  const { width, height } = sourceCanvas;
  const imageData = sourceCtx.getImageData(0, 0, width, height);
  const { data } = imageData;

  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const alpha = data[(y * width + x) * 4 + 3];
      if (alpha > 8) {
        minX = Math.min(minX, x);
        minY = Math.min(minY, y);
        maxX = Math.max(maxX, x);
        maxY = Math.max(maxY, y);
      }
    }
  }

  if (maxX < minX || maxY < minY) {
    return sourceCanvas;
  }

  const croppedCanvas = document.createElement("canvas");
  croppedCanvas.width = maxX - minX + 1;
  croppedCanvas.height = maxY - minY + 1;
  const croppedCtx = croppedCanvas.getContext("2d");
  if (!croppedCtx) {
    return sourceCanvas;
  }

  croppedCtx.drawImage(
    sourceCanvas,
    minX,
    minY,
    croppedCanvas.width,
    croppedCanvas.height,
    0,
    0,
    croppedCanvas.width,
    croppedCanvas.height,
  );

  return croppedCanvas;
};

const drawRoundedRect = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) => {
  const safeRadius = Math.max(0, Math.min(radius, width / 2, height / 2));
  ctx.beginPath();
  ctx.moveTo(x + safeRadius, y);
  ctx.lineTo(x + width - safeRadius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + safeRadius);
  ctx.lineTo(x + width, y + height - safeRadius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - safeRadius, y + height);
  ctx.lineTo(x + safeRadius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - safeRadius);
  ctx.lineTo(x, y + safeRadius);
  ctx.quadraticCurveTo(x, y, x + safeRadius, y);
  ctx.closePath();
};

const randomCloudSpacing = () =>
  CLOUD_MIN_SPACING + Math.random() * (CLOUD_MAX_SPACING - CLOUD_MIN_SPACING);

type CloudSprite = {
  x: number;
  y: number;
};

const randomCloudLane = () => CLOUD_MIN_Y + Math.random() * (CLOUD_MAX_Y - CLOUD_MIN_Y);

const createInitialClouds = () => {
  const clouds: CloudSprite[] = [];
  let nextX = -CLOUD_DRAW_WIDTH;
  for (let index = 0; index < CLOUD_COUNT; index += 1) {
    clouds.push({ x: nextX, y: randomCloudLane() });
    nextX += CLOUD_DRAW_WIDTH + randomCloudSpacing();
  }
  return clouds;
};

export function PollisGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const pipesRef = useRef<PipePair[]>([]);
  const velocityRef = useRef(0);
  const birdYRef = useRef(GAME_HEIGHT / 2);
  const scoreRef = useRef(0);
  const lastPipeSpawnRef = useRef(0);
  const cloudSpritesRef = useRef<CloudSprite[]>(createInitialClouds());

  const [isRunning, setIsRunning] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [spritesReady, setSpritesReady] = useState(false);
  const cloudCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const birdDownCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const birdUpCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const cornCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const draw = useCallback((ctx: CanvasRenderingContext2D) => {
    ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    const gradient = ctx.createLinearGradient(0, 0, 0, GAME_HEIGHT);
    gradient.addColorStop(0, "#dff4ff");
    gradient.addColorStop(1, "#8cd0ff");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    const cloudCanvas = cloudCanvasRef.current;
    if (cloudCanvas) {
      for (const cloud of cloudSpritesRef.current) {
        ctx.drawImage(cloudCanvas, cloud.x, cloud.y, CLOUD_DRAW_WIDTH, CLOUD_DRAW_HEIGHT);
      }
    }

    pipesRef.current.forEach((pipe) => {
      const topHeight = pipe.gapY - GAP_HEIGHT / 2;
      const bottomY = pipe.gapY + GAP_HEIGHT / 2;
      const bottomHeight = GAME_HEIGHT - bottomY;
      const pipeHitboxLeft =
        pipe.x + PIPE_RENDER_X_OFFSET + (PIPE_RENDER_WIDTH - PIPE_COLLISION_WIDTH) / 2;
      const pipeHitboxWidth = PIPE_COLLISION_WIDTH;

      const pipeRenderWidth = PIPE_RENDER_WIDTH;
      const pipeRenderX = pipe.x + PIPE_RENDER_X_OFFSET;
      const cornCanvas = cornCanvasRef.current;
      if (cornCanvas) {
        ctx.save();
        ctx.translate(0, topHeight);
        ctx.scale(1, -1);
        ctx.drawImage(
          cornCanvas,
          pipeRenderX,
          0,
          pipeRenderWidth,
          topHeight,
        );
        ctx.restore();

        ctx.drawImage(
          cornCanvas,
          pipeRenderX,
          bottomY,
          pipeRenderWidth,
          bottomHeight,
        );
      } else {
        ctx.fillStyle = "#ef9f27";
        ctx.fillRect(pipe.x, 0, PIPE_WIDTH, topHeight);
        ctx.fillRect(pipe.x, bottomY, PIPE_WIDTH, bottomHeight);
      }

      if (PIPE_HITBOX_DEBUG) {
        ctx.fillStyle = "rgba(239, 68, 68, 0.25)";
        ctx.strokeStyle = "rgba(185, 28, 28, 0.8)";
        ctx.lineWidth = 1;
        drawRoundedRect(
          ctx,
          pipeHitboxLeft,
          0,
          pipeHitboxWidth,
          topHeight,
          PIPE_HITBOX_DEBUG_RADIUS,
        );
        ctx.fill();
        ctx.stroke();
        drawRoundedRect(
          ctx,
          pipeHitboxLeft,
          bottomY,
          pipeHitboxWidth,
          bottomHeight,
          PIPE_HITBOX_DEBUG_RADIUS,
        );
        ctx.fill();
        ctx.stroke();
      }
    });

    const birdY = birdYRef.current;
    const birdFrame = velocityRef.current < 0 ? birdUpCanvasRef.current : birdDownCanvasRef.current;
    if (birdFrame) {
      const birdRenderSize = 54;
      ctx.drawImage(
        birdFrame,
        BIRD_X - birdRenderSize / 2,
        birdY - birdRenderSize / 2,
        birdRenderSize,
        birdRenderSize,
      );
    } else {
      ctx.beginPath();
      ctx.fillStyle = "#ffdc00";
      ctx.arc(BIRD_X, birdY, BIRD_SIZE / 2, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.fillStyle = "#ff9d00";
      ctx.moveTo(BIRD_X + 8, birdY);
      ctx.lineTo(BIRD_X + 22, birdY + 5);
      ctx.lineTo(BIRD_X + 8, birdY + 10);
      ctx.fill();

      ctx.beginPath();
      ctx.fillStyle = "#2a2a2a";
      ctx.arc(BIRD_X - 6, birdY - 4, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    if (BIRD_HITBOX_DEBUG) {
      const birdHitboxLeft = BIRD_X - BIRD_HITBOX_SIZE / 2;
      const birdHitboxTop = birdY - BIRD_HITBOX_SIZE / 2;
      ctx.fillStyle = "rgba(59, 130, 246, 0.22)";
      ctx.strokeStyle = "rgba(29, 78, 216, 0.9)";
      ctx.lineWidth = 1;
      drawRoundedRect(
        ctx,
        birdHitboxLeft,
        birdHitboxTop,
        BIRD_HITBOX_SIZE,
        BIRD_HITBOX_SIZE,
        BIRD_HITBOX_DEBUG_RADIUS,
      );
      ctx.fill();
      ctx.stroke();
    }

    ctx.fillStyle = "#993c1d";
    ctx.font = "500 24px var(--font-display)";
    ctx.fillText(`Puntos: ${scoreRef.current}`, 16, 34);
  }, []);

  const reset = useCallback(() => {
    pipesRef.current = [];
    velocityRef.current = 0;
    birdYRef.current = GAME_HEIGHT / 2;
    scoreRef.current = 0;
    lastPipeSpawnRef.current = 0;
    cloudSpritesRef.current = createInitialClouds();
    setScore(0);
    setIsGameOver(false);
  }, []);

  const flap = useCallback(() => {
    if (!isRunning || isGameOver) {
      return;
    }
    velocityRef.current = FLAP_FORCE;
  }, [isGameOver, isRunning]);

  const stopGame = useCallback(() => {
    setIsRunning(false);
    setIsGameOver(true);
    setBestScore((prev) => Math.max(prev, scoreRef.current));
  }, []);

  const startGame = useCallback(() => {
    reset();
    setIsRunning(true);
  }, [reset]);

  const flapFromPointer = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      event.preventDefault();
      flap();
    },
    [flap],
  );

  const flapFromTouch = useCallback(
    (event: TouchEvent<HTMLElement>) => {
      event.preventDefault();
      flap();
    },
    [flap],
  );

  useEffect(() => {
    const cloud = new Image();
    cloud.onload = () => {
      const cloudCanvas = document.createElement("canvas");
      cloudCanvas.width = cloud.width;
      cloudCanvas.height = cloud.height;
      const cloudCtx = cloudCanvas.getContext("2d");
      if (cloudCtx) {
        cloudCtx.drawImage(cloud, 0, 0);
        stripDarkBackground(cloudCanvas);
      }
      cloudCanvasRef.current = cropToOpaqueBounds(cloudCanvas);
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (ctx) {
        draw(ctx);
      }
    };
    cloud.src = CLOUD_PATH;
  }, [draw]);

  useEffect(() => {
    const loadBirdImage = (
      imagePath: string,
      assign: (canvas: HTMLCanvasElement) => void,
    ) => {
      const image = new Image();
      image.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = image.width;
        canvas.height = image.height;
        const imageCtx = canvas.getContext("2d");
        if (imageCtx) {
          imageCtx.drawImage(image, 0, 0);
          stripDarkBackground(canvas);
        }
        assign(cropToOpaqueBounds(canvas));
      };
      image.src = imagePath;
    };

    loadBirdImage(BIRD_DOWN_PATH, (canvas) => {
      birdDownCanvasRef.current = canvas;
      const canvasElement = canvasRef.current;
      const ctx = canvasElement?.getContext("2d");
      if (ctx) {
        draw(ctx);
      }
    });

    loadBirdImage(BIRD_UP_PATH, (canvas) => {
      birdUpCanvasRef.current = canvas;
      const canvasElement = canvasRef.current;
      const ctx = canvasElement?.getContext("2d");
      if (ctx) {
        draw(ctx);
      }
    });
  }, [draw]);

  useEffect(() => {
    const sprite = new Image();
    sprite.onload = () => {
      const cornCanvas = document.createElement("canvas");
      cornCanvas.width = sprite.naturalWidth || sprite.width;
      cornCanvas.height = sprite.naturalHeight || sprite.height;
      const cornCtx = cornCanvas.getContext("2d");
      if (cornCtx) {
        cornCtx.drawImage(sprite, 0, 0);
        stripDarkBackground(cornCanvas);
      }
      cornCanvasRef.current = cropToOpaqueBounds(cornCanvas);

      setSpritesReady(true);
    };
    sprite.onerror = () => {
      setSpritesReady(false);
    };
    sprite.src = SPRITE_PATH;

    if (sprite.complete) {
      setSpritesReady(true);
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.code === "Space") {
        event.preventDefault();
        flap();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [flap]);

  useEffect(() => {
    const savedBestScore = window.sessionStorage.getItem(BEST_SCORE_SESSION_KEY);
    if (!savedBestScore) {
      return;
    }

    const parsedBestScore = Number.parseInt(savedBestScore, 10);
    if (Number.isFinite(parsedBestScore) && parsedBestScore >= 0) {
      setBestScore(parsedBestScore);
    }
  }, []);

  useEffect(() => {
    window.sessionStorage.setItem(BEST_SCORE_SESSION_KEY, String(bestScore));
  }, [bestScore]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) {
      return;
    }
    draw(ctx);
  }, [draw, spritesReady]);

  useEffect(() => {
    if (!isRunning) {
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
      }
      return;
    }

    const loop = (timestamp: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");

      if (!canvas || !ctx) {
        return;
      }

      if (timestamp - lastPipeSpawnRef.current > PIPE_INTERVAL) {
        pipesRef.current = [
          ...pipesRef.current,
          { x: GAME_WIDTH, gapY: 160 + Math.random() * 220, passed: false },
        ];
        lastPipeSpawnRef.current = timestamp;
      }

      velocityRef.current += GRAVITY;
      birdYRef.current += velocityRef.current;
      cloudSpritesRef.current = cloudSpritesRef.current.map((cloud) => ({
        ...cloud,
        x: cloud.x - CLOUD_SPEED,
      }));

      cloudSpritesRef.current = cloudSpritesRef.current
        .sort((a, b) => a.x - b.x)
        .map((cloud, index, clouds) => {
          if (cloud.x + CLOUD_DRAW_WIDTH >= 0) {
            return cloud;
          }

          const rightMostCloud = clouds[clouds.length - 1];
          if (!rightMostCloud) {
            return cloud;
          }

          return {
            x: rightMostCloud.x + CLOUD_DRAW_WIDTH + randomCloudSpacing(),
            y: randomCloudLane(),
          };
        })
        .sort((a, b) => a.x - b.x);

      pipesRef.current = pipesRef.current
        .map((pipe) => ({ ...pipe, x: pipe.x - PIPE_SPEED }))
        .filter((pipe) => pipe.x + PIPE_WIDTH > -20);

      const birdTop = birdYRef.current - BIRD_HITBOX_SIZE / 2;
      const birdBottom = birdYRef.current + BIRD_HITBOX_SIZE / 2;
      const birdLeft = BIRD_X - BIRD_HITBOX_SIZE / 2;
      const birdRight = BIRD_X + BIRD_HITBOX_SIZE / 2;
      let shouldStop = false;

      const nextPipes = pipesRef.current.map((pipe) => {
        const pipeHitboxLeft =
          pipe.x + PIPE_RENDER_X_OFFSET + (PIPE_RENDER_WIDTH - PIPE_COLLISION_WIDTH) / 2;
        const pipeHitboxRight = pipeHitboxLeft + PIPE_COLLISION_WIDTH;
        const collidesX = birdRight > pipeHitboxLeft && birdLeft < pipeHitboxRight;
        const gapTop = pipe.gapY - GAP_HEIGHT / 2;
        const gapBottom = pipe.gapY + GAP_HEIGHT / 2;
        const collidesY =
          birdTop < gapTop + PIPE_GAP_COLLISION_PADDING ||
          birdBottom > gapBottom - PIPE_GAP_COLLISION_PADDING;

        if (collidesX && collidesY) {
          shouldStop = true;
          return pipe;
        }

        if (!pipe.passed && pipeHitboxRight < birdLeft) {
          scoreRef.current += 1;
          setScore(scoreRef.current);
          return { ...pipe, passed: true };
        }

        return pipe;
      });

      pipesRef.current = nextPipes;

      if (birdTop < 0 || birdBottom > GAME_HEIGHT) {
        shouldStop = true;
      }

      if (shouldStop) {
        stopGame();
        return;
      }

      draw(ctx);
      frameRef.current = window.requestAnimationFrame(loop);
    };

    frameRef.current = window.requestAnimationFrame(loop);
    return () => {
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, [draw, isRunning, stopGame]);

  return (
    <section
      id="juego"
      className="rounded-3xl border border-[color:var(--color-border)] bg-[color:var(--color-bg-primary)] p-5 shadow-[0_8px_24px_rgba(60,52,137,0.12)]"
    >
      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-[color:var(--color-text-secondary)]">Mini juego</p>
          <h2 className="font-display text-2xl font-medium text-[color:var(--color-text-primary)]">
            El Pollito volador
          </h2>
          <p className="text-sm text-[color:var(--color-text-secondary)]">
            Haz click o presiona espacio para aletear y esquivar los elotes.
          </p>
        </div>
        <div className="rounded-xl bg-[color:var(--color-accent-bg)] px-3 py-2 text-sm text-[color:var(--color-accent-text)]">
          Mejor puntaje: <strong>{bestScore}</strong>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[360px] rounded-2xl border border-[color:var(--color-border)] bg-[color:var(--color-bg-secondary)] p-2">
        <canvas
          ref={canvasRef}
          width={GAME_WIDTH}
          height={GAME_HEIGHT}
          className="h-auto w-full rounded-xl"
          onClick={flap}
          onPointerDown={flapFromPointer}
          onTouchStart={flapFromTouch}
          style={{ touchAction: "manipulation", backgroundColor: "#dff4ff" }}
          aria-label="Mini juego de Los Pollis"
        />
        {!isRunning ? (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6">
            <button
              type="button"
              onClick={startGame}
              className="pointer-events-auto min-h-11 rounded-xl bg-[color:var(--color-text-primary)] px-4 py-2 text-sm font-medium text-[color:var(--color-bg-primary)] transition hover:opacity-85"
            >
              {isGameOver ? "Jugar de nuevo" : "Iniciar juego"}
            </button>
          </div>
        ) : null}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <p className="text-sm text-[color:var(--color-text-secondary)]">Puntos actuales: {score}</p>

        {isGameOver ? (
          <p className="text-sm font-medium text-[color:var(--color-coral-600)]">Game over</p>
        ) : null}
      </div>
    </section>
  );
}
