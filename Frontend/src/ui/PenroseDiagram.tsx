import { useEffect, useRef } from "react";
import { useOrientation } from "../hooks/useOrientation";

interface PenroseDiagramProps {
  sceneId: number;
  act?: number;
}

const SCENE_POSITIONS: Record<number, { x: number; y: number; label: string }> = {
  1:  { x: 0.15, y: 0.75, label: "Far field" },
  2:  { x: 0.25, y: 0.70, label: "Outer region" },
  3:  { x: 0.30, y: 0.65, label: "Approaching" },
  4:  { x: 0.35, y: 0.62, label: "Near horizon" },
  5:  { x: 0.38, y: 0.60, label: "Stretched horizon" },
  6:  { x: 0.40, y: 0.58, label: "Horizon" },
  7:  { x: 0.42, y: 0.55, label: "Decohering" },
  8:  { x: 0.45, y: 0.52, label: "Inside" },
  9:  { x: 0.48, y: 0.50, label: "Deep inside" },
  10: { x: 0.50, y: 0.48, label: "AdS₂ throat" },
  11: { x: 0.46, y: 0.54, label: "KN geometry" },
  12: { x: 0.55, y: 0.20, label: "Singularity" },
  13: { x: 0.20, y: 0.85, label: "Extended" },
  14: { x: 0.10, y: 0.90, label: "Infinity" },
  15: { x: 0.42, y: 0.60, label: "Frozen" },
  16: { x: 0.52, y: 0.46, label: "Entangled" },
  17: { x: 0.54, y: 0.44, label: "Scrambled" },
  18: { x: 0.56, y: 0.42, label: "Boundary" },
  19: { x: 0.50, y: 0.45, label: "Decoder" },
  20: { x: 0.42, y: 0.58, label: "Firewall" },
  21: { x: 0.58, y: 0.30, label: "Cauchy horizon" },
  22: { x: 0.90, y: 0.80, label: "New boundary" },
  23: { x: 0.85, y: 0.75, label: "New universe" },
};

export function PenroseDiagram({ sceneId, act }: PenroseDiagramProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pos = SCENE_POSITIONS[sceneId] ?? SCENE_POSITIONS[1];
  const { isSmallScreen, isLandscape } = useOrientation();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    ctx.fillStyle = "rgba(4,6,14,0.95)";
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = "rgba(125,211,252,0.3)";
    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.moveTo(W * 0.1, H * 0.1);
    ctx.lineTo(W * 0.9, H * 0.5);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(W * 0.1, H * 0.9);
    ctx.lineTo(W * 0.9, H * 0.5);
    ctx.stroke();

    ctx.strokeStyle = "rgba(255,138,61,0.5)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(W * 0.1, H * 0.1);
    ctx.lineTo(W * 0.5, H * 0.5);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(W * 0.1, H * 0.9);
    ctx.lineTo(W * 0.5, H * 0.5);
    ctx.stroke();

    ctx.strokeStyle = "rgba(248,113,113,0.7)";
    ctx.lineWidth = 2;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(W * 0.5, H * 0.1);
    ctx.lineTo(W * 0.9, H * 0.1);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = "rgba(185,139,255,0.4)";
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(W * 0.5, H * 0.5);
    ctx.lineTo(W * 0.7, H * 0.3);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(W * 0.5, H * 0.5);
    ctx.lineTo(W * 0.7, H * 0.7);
    ctx.stroke();
    ctx.setLineDash([]);


    ctx.fillStyle = "rgba(125,211,252,0.4)";
    ctx.font = "7px monospace";
    ctx.fillText("I⁺", W * 0.88, H * 0.42);
    ctx.fillText("I⁻", W * 0.88, H * 0.60);
    ctx.fillStyle = "rgba(248,113,113,0.6)";
    ctx.fillText("sing.", W * 0.65, H * 0.08);
    ctx.fillStyle = "rgba(255,138,61,0.5)";
    ctx.fillText("H⁺", W * 0.28, H * 0.28);

    const px = pos.x * W;
    const py = (1 - pos.y) * H;

    const gradient = ctx.createRadialGradient(px, py, 0, px, py, 8);
    gradient.addColorStop(0, "rgba(125,211,252,0.8)");
    gradient.addColorStop(1, "rgba(125,211,252,0)");
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(px, py, 8, 0, Math.PI * 2);
    ctx.fill();

    // Inner dot
    ctx.fillStyle = "#7dd3fc";
    ctx.beginPath();
    ctx.arc(px, py, 3, 0, Math.PI * 2);
    ctx.fill();

  }, [sceneId, pos]);

  return (
  <div
    style={{
      position: "fixed",
      top: isLandscape && isSmallScreen ? "50%" : "auto",
      bottom: isLandscape && isSmallScreen
        ? "auto"
        : "max(env(safe-area-inset-bottom), 12px)",
      left: isLandscape && isSmallScreen ? "auto" : (isSmallScreen ? "8px" : "14px"),
      right: isLandscape && isSmallScreen ? "8px" : "auto",
      transform: isLandscape && isSmallScreen
        ? "translateY(-50%) scale(0.55)"
        : isSmallScreen
        ? "scale(0.6)"
        : "scale(1)",
      transformOrigin: isLandscape && isSmallScreen ? "center right" : "bottom left",
      zIndex: isSmallScreen ? 3 : 6,
      display: "flex",
      flexDirection: "column",
      gap: "0.2rem",
      opacity: isSmallScreen ? 0.65 : 1,
      pointerEvents: isSmallScreen ? "none" : "auto",
    }}
  >
    <div style={{
      fontSize: "0.55rem",
      letterSpacing: "0.1em",
      color: "rgba(125,211,252,0.4)",
      textTransform: "uppercase",
      textAlign: "center",
    }}>
      Penrose
    </div>
    <canvas
      ref={canvasRef}
      width={90}
      height={90}
      style={{
        borderRadius: "8px",
        border: "1px solid rgba(125,211,252,0.1)",
        backdropFilter: "blur(4px)",
      }}
    />
    <div style={{
      fontSize: "0.55rem",
      color: "rgba(125,211,252,0.5)",
      textAlign: "center",
      fontFamily: "monospace",
    }}>
      {pos.label}
    </div>
  </div>
);
}