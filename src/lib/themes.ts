export type ThemeId =
  | "obsidian-gold"
  | "royal-red"
  | "monochrome"
  | "emerald"
  | "leather-blue"
  | "amethyst"
  | "copper"
  | "nordic-slate"
  | "rose-gold"
  | "midnight-sand";

export interface ThemeSpec {
  id: ThemeId;
  name: string;
  bg: string;
  bgSoft: string;
  bgDeep: string;
  surfaceA: string;
  surfaceB: string;
  cardTop: string;
  cardMid: string;
  cardBot: string;
  accent: string;
  accentLight: string;
  accentDeep: string;
  accentWarm: string;
  onAccent: string;
  cream: string;
  creamBright: string;
  muted: string;
  muted2: string;
  mutedDim: string;
  mutedFoot: string;
  titleFrom: string;
  accentRgb: string;
  lightRgb: string;
  deepRgb: string;
  bgRgb: string;
  softRgb: string;
  creamRgb: string;
  thumb: string;
  thumbHover: string;
}

export const THEMES: ThemeSpec[] = [
  {
    id: "obsidian-gold",
    name: "Obsidian Gold",
    bg: "#12100e",
    bgSoft: "#0f0d0b",
    bgDeep: "#0b0907",
    surfaceA: "46, 37, 24",
    surfaceB: "22, 18, 14",
    cardTop: "44, 34, 22",
    cardMid: "22, 18, 13",
    cardBot: "12, 10, 8",
    accent: "#d4af7a",
    accentLight: "#e8d4a0",
    accentDeep: "#a86b3d",
    accentWarm: "#e8b4a0",
    onAccent: "#0f0d0b",
    cream: "#f5ece4",
    creamBright: "#e9e3d5",
    muted: "#a89f8f",
    muted2: "#c4bcae",
    mutedDim: "#7a7264",
    mutedFoot: "#6d6558",
    titleFrom: "#f2ead9",
    accentRgb: "212, 175, 122",
    lightRgb: "232, 212, 160",
    deepRgb: "168, 107, 61",
    bgRgb: "18, 16, 14",
    softRgb: "15, 13, 11",
    creamRgb: "245, 236, 228",
    thumb: "#3a2f20",
    thumbHover: "#5a4630",
  },
  {
    id: "royal-red",
    name: "Royal Red",
    bg: "#13080b",
    bgSoft: "#0e0508",
    bgDeep: "#090305",
    surfaceA: "58, 18, 28",
    surfaceB: "24, 9, 13",
    cardTop: "56, 16, 26",
    cardMid: "24, 9, 14",
    cardBot: "12, 4, 7",
    accent: "#d94a5a",
    accentLight: "#f4b9c0",
    accentDeep: "#912032",
    accentWarm: "#ee8e9a",
    onAccent: "#140609",
    cream: "#f9eff0",
    creamBright: "#f1e3e5",
    muted: "#b0969a",
    muted2: "#cbb7ba",
    mutedDim: "#82686d",
    mutedFoot: "#6f585c",
    titleFrom: "#fbecee",
    accentRgb: "217, 74, 90",
    lightRgb: "244, 185, 192",
    deepRgb: "145, 32, 50",
    bgRgb: "19, 8, 11",
    softRgb: "14, 5, 8",
    creamRgb: "249, 239, 240",
    thumb: "#471a24",
    thumbHover: "#6b2634",
  },
  {
    id: "monochrome",
    name: "Black & White",
    bg: "#09090b",
    bgSoft: "#060608",
    bgDeep: "#030304",
    surfaceA: "36, 36, 40",
    surfaceB: "15, 15, 18",
    cardTop: "34, 34, 38",
    cardMid: "16, 16, 19",
    cardBot: "8, 8, 10",
    accent: "#e4e4e7",
    accentLight: "#ffffff",
    accentDeep: "#8a8a93",
    accentWarm: "#d4d4d8",
    onAccent: "#09090b",
    cream: "#f4f4f5",
    creamBright: "#ffffff",
    muted: "#9ca3af",
    muted2: "#c7cad0",
    mutedDim: "#71717a",
    mutedFoot: "#5e5e66",
    titleFrom: "#ffffff",
    accentRgb: "228, 228, 231",
    lightRgb: "255, 255, 255",
    deepRgb: "138, 138, 147",
    bgRgb: "9, 9, 11",
    softRgb: "6, 6, 8",
    creamRgb: "244, 244, 245",
    thumb: "#2b2b30",
    thumbHover: "#46464f",
  },
  {
    id: "emerald",
    name: "Emerald Green",
    bg: "#07110d",
    bgSoft: "#050c09",
    bgDeep: "#030806",
    surfaceA: "16, 48, 35",
    surfaceB: "8, 22, 17",
    cardTop: "15, 45, 33",
    cardMid: "8, 22, 17",
    cardBot: "4, 11, 8",
    accent: "#38c188",
    accentLight: "#a7f3d0",
    accentDeep: "#1d7a55",
    accentWarm: "#7edbb2",
    onAccent: "#04140d",
    cream: "#ebf7f2",
    creamBright: "#e0f2ea",
    muted: "#8ea89c",
    muted2: "#b4c9bf",
    mutedDim: "#617c70",
    mutedFoot: "#52695e",
    titleFrom: "#e6fbf1",
    accentRgb: "56, 193, 136",
    lightRgb: "167, 243, 208",
    deepRgb: "29, 122, 85",
    bgRgb: "7, 17, 13",
    softRgb: "5, 12, 9",
    creamRgb: "235, 247, 242",
    thumb: "#183e2f",
    thumbHover: "#255e47",
  },
  {
    id: "leather-blue",
    name: "Leather Blue",
    bg: "#080d16",
    bgSoft: "#050911",
    bgDeep: "#03060b",
    surfaceA: "20, 36, 62",
    surfaceB: "10, 17, 30",
    cardTop: "20, 35, 60",
    cardMid: "10, 17, 30",
    cardBot: "5, 9, 17",
    accent: "#6aa2df",
    accentLight: "#c8e0f8",
    accentDeep: "#325e94",
    accentWarm: "#9bc2ec",
    onAccent: "#06101c",
    cream: "#ecf2f8",
    creamBright: "#e1eaf4",
    muted: "#8ea0b5",
    muted2: "#b4c3d4",
    mutedDim: "#617387",
    mutedFoot: "#516072",
    titleFrom: "#ebf4fc",
    accentRgb: "106, 162, 223",
    lightRgb: "200, 224, 248",
    deepRgb: "50, 94, 148",
    bgRgb: "8, 13, 22",
    softRgb: "5, 9, 17",
    creamRgb: "236, 242, 248",
    thumb: "#1e3454",
    thumbHover: "#2d4e7c",
  },
  {
    id: "amethyst",
    name: "Royal Amethyst",
    bg: "#0d0814",
    bgSoft: "#09050e",
    bgDeep: "#050308",
    surfaceA: "42, 24, 62",
    surfaceB: "18, 11, 28",
    cardTop: "40, 24, 58",
    cardMid: "19, 12, 28",
    cardBot: "10, 6, 16",
    accent: "#b48bf5",
    accentLight: "#e3d3ff",
    accentDeep: "#7142b5",
    accentWarm: "#cfb4f9",
    onAccent: "#0e0619",
    cream: "#f3eef9",
    creamBright: "#ebe3f5",
    muted: "#a095b3",
    muted2: "#c2b8d1",
    mutedDim: "#736787",
    mutedFoot: "#625773",
    titleFrom: "#f1e8ff",
    accentRgb: "180, 139, 245",
    lightRgb: "227, 211, 255",
    deepRgb: "113, 66, 181",
    bgRgb: "13, 8, 20",
    softRgb: "9, 5, 14",
    creamRgb: "243, 238, 249",
    thumb: "#35214d",
    thumbHover: "#503273",
  },
  {
    id: "copper",
    name: "Copper Forge",
    bg: "#120c08",
    bgSoft: "#0d0805",
    bgDeep: "#080503",
    surfaceA: "54, 30, 18",
    surfaceB: "24, 14, 9",
    cardTop: "52, 29, 17",
    cardMid: "24, 14, 9",
    cardBot: "12, 7, 4",
    accent: "#df864c",
    accentLight: "#f6cca6",
    accentDeep: "#984c23",
    accentWarm: "#eda779",
    onAccent: "#140904",
    cream: "#f7eee7",
    creamBright: "#efe3d8",
    muted: "#ad988a",
    muted2: "#cab8ab",
    mutedDim: "#7d685b",
    mutedFoot: "#6b594d",
    titleFrom: "#faeade",
    accentRgb: "223, 134, 76",
    lightRgb: "246, 204, 166",
    deepRgb: "152, 76, 35",
    bgRgb: "18, 12, 8",
    softRgb: "13, 8, 5",
    creamRgb: "247, 238, 231",
    thumb: "#45291a",
    thumbHover: "#693d26",
  },
  {
    id: "nordic-slate",
    name: "Nordic Slate",
    bg: "#070e11",
    bgSoft: "#050a0c",
    bgDeep: "#030608",
    surfaceA: "18, 42, 48",
    surfaceB: "9, 20, 24",
    cardTop: "18, 40, 46",
    cardMid: "9, 20, 24",
    cardBot: "4, 10, 12",
    accent: "#5ec4c8",
    accentLight: "#c6eff0",
    accentDeep: "#2e7b80",
    accentWarm: "#92dade",
    onAccent: "#041214",
    cream: "#ecf5f6",
    creamBright: "#e0eef0",
    muted: "#8ea3a6",
    muted2: "#b4c6c9",
    mutedDim: "#61767a",
    mutedFoot: "#526366",
    titleFrom: "#e6f8f9",
    accentRgb: "94, 196, 200",
    lightRgb: "198, 239, 240",
    deepRgb: "46, 123, 128",
    bgRgb: "7, 14, 17",
    softRgb: "5, 10, 12",
    creamRgb: "236, 245, 246",
    thumb: "#1a3b40",
    thumbHover: "#285860",
  },
  {
    id: "rose-gold",
    name: "Rose Gold",
    bg: "#110a0c",
    bgSoft: "#0c0708",
    bgDeep: "#080405",
    surfaceA: "50, 30, 32",
    surfaceB: "22, 13, 15",
    cardTop: "48, 29, 31",
    cardMid: "22, 13, 15",
    cardBot: "11, 6, 8",
    accent: "#dfa09a",
    accentLight: "#f6d4cf",
    accentDeep: "#9b5a56",
    accentWarm: "#eeb9b2",
    onAccent: "#14090a",
    cream: "#f8efee",
    creamBright: "#f0e3e1",
    muted: "#ad9a98",
    muted2: "#c9b8b6",
    mutedDim: "#7d6c6a",
    mutedFoot: "#6b5c5a",
    titleFrom: "#fbedea",
    accentRgb: "223, 160, 154",
    lightRgb: "246, 212, 207",
    deepRgb: "155, 90, 86",
    bgRgb: "17, 10, 12",
    softRgb: "12, 7, 8",
    creamRgb: "248, 239, 238",
    thumb: "#402628",
    thumbHover: "#61383b",
  },
  {
    id: "midnight-sand",
    name: "Midnight Sand",
    bg: "#0e0d0b",
    bgSoft: "#0a0907",
    bgDeep: "#060504",
    surfaceA: "39, 35, 29",
    surfaceB: "19, 17, 14",
    cardTop: "37, 33, 27",
    cardMid: "19, 17, 14",
    cardBot: "10, 9, 7",
    accent: "#c9b99b",
    accentLight: "#ece4d4",
    accentDeep: "#7f705a",
    accentWarm: "#dfd1b8",
    onAccent: "#100f0b",
    cream: "#f4f1ea",
    creamBright: "#ebe6dc",
    muted: "#a39e93",
    muted2: "#c2bdb2",
    mutedDim: "#757066",
    mutedFoot: "#635f56",
    titleFrom: "#f4efe5",
    accentRgb: "201, 185, 155",
    lightRgb: "236, 228, 212",
    deepRgb: "127, 112, 90",
    bgRgb: "14, 13, 11",
    softRgb: "10, 9, 7",
    creamRgb: "244, 241, 234",
    thumb: "#322e26",
    thumbHover: "#4d473b",
  },
];

export const DEFAULT_THEME_ID: ThemeId = "obsidian-gold";

export function getTheme(id: string | null | undefined): ThemeSpec {
  return THEMES.find((t) => t.id === id) ?? THEMES[0];
}

export function applyThemeVars(theme: ThemeSpec) {
  const root = document.documentElement;
  root.dataset.theme = theme.id;
  const s = root.style;
  s.setProperty("--t-bg", theme.bg);
  s.setProperty("--t-bg-soft", theme.bgSoft);
  s.setProperty("--t-bg-deep", theme.bgDeep);
  s.setProperty("--t-surface-a", theme.surfaceA);
  s.setProperty("--t-surface-b", theme.surfaceB);
  s.setProperty("--t-card-top", theme.cardTop);
  s.setProperty("--t-card-mid", theme.cardMid);
  s.setProperty("--t-card-bot", theme.cardBot);
  s.setProperty("--t-accent", theme.accent);
  s.setProperty("--t-accent-light", theme.accentLight);
  s.setProperty("--t-accent-deep", theme.accentDeep);
  s.setProperty("--t-accent-warm", theme.accentWarm);
  s.setProperty("--t-on-accent", theme.onAccent);
  s.setProperty("--t-cream", theme.cream);
  s.setProperty("--t-cream-bright", theme.creamBright);
  s.setProperty("--t-muted", theme.muted);
  s.setProperty("--t-muted-2", theme.muted2);
  s.setProperty("--t-muted-dim", theme.mutedDim);
  s.setProperty("--t-muted-foot", theme.mutedFoot);
  s.setProperty("--t-title-from", theme.titleFrom);
  s.setProperty("--t-accent-rgb", theme.accentRgb);
  s.setProperty("--t-light-rgb", theme.lightRgb);
  s.setProperty("--t-deep-rgb", theme.deepRgb);
  s.setProperty("--t-bg-rgb", theme.bgRgb);
  s.setProperty("--t-soft-rgb", theme.softRgb);
  s.setProperty("--t-cream-rgb", theme.creamRgb);
  s.setProperty("--t-thumb", theme.thumb);
  s.setProperty("--t-thumb-hover", theme.thumbHover);
}
