import type { ComponentProps } from "react";

type ContainerProps = ComponentProps<"div"> & { size?: "page" | "prose" };

export function Container({ size = "page", className = "", ...props }: ContainerProps) {
  const width = size === "prose" ? "max-w-prose" : "max-w-page";
  return <div className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${width} ${className}`} {...props} />;
}
