// App-wide facts. Replace the [[placeholders]] per project: grep -rn "\[\[" src docs
export const appConfig = {
  name: "[[App name]]",
  description: "[[One sentence on what the app does and who uses it]]",
} as const;
