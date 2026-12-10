export const lightColors = {
  background: "#F7F4ED",
  surface: "#FFFFFF",
  text: "#26332B",
  muted: "#737A75",
  border: "#E7E0D3",
  primary: "#286247",
  primarySoft: "#E8F0EA",
  accent: "#D9343D",
  gold: "#B99A62",
  notification: "#D9343D",
} as const;

export const darkColors = {
  background: "#151A17",
  surface: "#202722",
  text: "#F4F1E9",
  muted: "#A6B0A8",
  border: "#354139",
  primary: "#78AE8C",
  primarySoft: "#293B30",
  accent: "#F06B70",
  gold: "#D0B477",
  notification: "#F06B70",
} as const;

export type ThemeColors = { [Token in keyof typeof lightColors]: string };
export type ThemeMode = "light" | "dark";
