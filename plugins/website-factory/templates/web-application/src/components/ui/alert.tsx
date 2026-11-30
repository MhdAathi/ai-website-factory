import type { ReactNode } from "react";

type Tone = "error" | "success" | "info";

const tones: Record<Tone, string> = {
  error: "border-error text-error",
  success: "border-success text-success",
  info: "border-info text-info",
};

// Text carries the meaning; colour only reinforces it. Errors use role="alert", the rest role="status".
export function Alert({ tone = "info", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <div role={tone === "error" ? "alert" : "status"} className={`rounded-control border bg-surface p-4 font-medium ${tones[tone]}`}>
      {children}
    </div>
  );
}
