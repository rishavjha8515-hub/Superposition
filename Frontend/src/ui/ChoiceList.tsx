import { HtmlHTMLAttributes } from "react";
import type { SceneChoice } from "../api/client";
import { audioEngine } from "./audioEngine";

interface ChoiceListProps {
    choices: SceneChoice[];
    disabled: boolean;
    onChoose: (choiceId: string) => void;
}

export function ChoiceList({ choices, disabled, onChoose }: ChoiceListProps) {
  if (choices.length === 0) return null;
  
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", marginTop: "1rem",position: "relative", zIndex: 5}}>
        {choices.map((choice) => (
            <button 
            key={choice.id}
            disabled={disabled}
            onClick={() =>  { if (navigator.vibrate) navigator.vibrate(50);audioEngine.playChoiceSound(); onChoose(choice.id); }}
            style={{
                textAlign: "left",
                padding: "0.85rem 1rem",
                background: "rgba(255,255,256,0.06)",
                border: "1px solid rgba(255,255,255,0.14)",
                borderRadius: "10px",
                color: "#f0f4f8",
                fontSize: "0.92rem",
                lineHeight: 1.4,
                cursor:disabled ? "default" : "pointer",
                opacity: disabled ? 0.5 : 1,
                transition: "background 0.15s, border-color 0.15s",
                backdropFilter: "blur(4px)",
            }}
            onMouseEnter={(e) => {
               (e.currentTarget as HTMLButtonElement).style.background = "rgba(125,211,252,0.12)";
               (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(125,211,252,0.4)";
               (e.currentTarget as HTMLButtonElement).style.color = "#e8f4ff";
               (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 12px rgba(125,211,252,0.15)";
            }}
            onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.06)";
                (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.14)";
                (e.currentTarget as HTMLButtonElement).style.color = "#f0f4f8";
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
           }}
            onTouchCancel={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(125, 211, 252 0.15)";
                (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(125,211,252,0.4)";
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 0 12px rgba(125,211,252,0.2)";
            }}
            onTouchEnd={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.06)";
                (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.14)";
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "none";
            }}
            >
                {choice.label}
            </button>
            ))}
    </div>
  );
}