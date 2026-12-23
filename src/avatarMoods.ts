import { createAvatar, type CreatedAvatarComponent } from "@bible-strong/avatar-react";
import arceusAvatarData from "./arceus.avatar.json";

type SurfaceType =
  | "sphere"
  | "cube"
  | "capsule"
  | "cone"
  | "diamond"
  | "trapezoid";

type Surface = {
  type: SurfaceType;
  width: number;
  height: number;
  depth: number;
  roundness: number;
  morphRoundness?: number;
  tipRoundness?: number;
  baseRoundness?: number;
  topScale?: number;
  bottomScale?: number;
};

type BodyNode = {
  surface: Surface;
  position: [number, number, number];
  rotation: [number, number, number];
  followsHead?: boolean;
};

type Body = {
  primary: Surface;
  nodes: BodyNode[];
};

export type MoodShape =
  | "circle"
  | "cloud"
  | "raindrop"
  | "prism"
  | "heart"
  | "leaf"
  | "spikes"
  | "snowflake"
  | "star"
  | "thunderbolt";

export type AvatarMood = {
  id: string;
  word: string;
  label: string;
  shape: MoodShape;
  state: string;
  face: string;
  color: `#${string}`;
  rgb: string;
  component: CreatedAvatarComponent;
};

type MoodConfig = Omit<AvatarMood, "component"> & { body: Body };

const surface = (
  type: SurfaceType,
  width: number,
  height: number,
  depth: number,
  roundness = 0,
  extras: Partial<Surface> = {},
): Surface => ({ type, width, height, depth, roundness, ...extras });

const node = (
  shape: Surface,
  x: number,
  y: number,
  z = -35,
  rotation: [number, number, number] = [0, 0, 0],
): BodyNode => ({ surface: shape, position: [x, y, z], rotation });

const radialNodes = (
  count: number,
  radius: number,
  makeSurface: () => Surface,
  tipRadius?: number,
): BodyNode[] => Array.from({ length: count }, (_, index) => {
  const angle = (index / count) * 360 + 180;
  const radians = (angle * Math.PI) / 180;
  return node(
    makeSurface(),
    Math.sin(radians) * radius,
    Math.cos(radians) * radius,
    -40,
    [0, 0, 180 - angle],
  );
}).concat(tipRadius === undefined ? [] : Array.from({ length: count }, (_, index) => {
  const angle = (index / count) * 360 + 180;
  const radians = (angle * Math.PI) / 180;
  return node(
    surface("diamond", 38, 50, 28, 0.08),
    Math.sin(radians) * tipRadius,
    Math.cos(radians) * tipRadius,
    -42,
    [0, 0, 180 - angle],
  );
}));

const circleBody: Body = {
  primary: surface("sphere", 240, 240, 220, 1),
  nodes: [],
};

const cloudBody: Body = {
  primary: surface("sphere", 150, 150, 130, 1),
  nodes: [
    node(surface("sphere", 130, 125, 115, 1), -65, 15),
    node(surface("sphere", 145, 140, 125, 1), 65, 12),
    node(surface("sphere", 140, 145, 125, 1), -35, -48, -45),
    node(surface("sphere", 155, 155, 135, 1), 35, -55, -45),
    node(surface("capsule", 110, 230, 120, 1), 0, 45, -40, [0, 0, 90]),
  ],
};

const raindropBody: Body = {
  primary: surface("sphere", 185, 180, 160, 1),
  nodes: [
    node(surface("cone", 180, 185, 150, 0.28, {
      tipRoundness: 0.16,
      baseRoundness: 0.65,
    }), 0, -80, -35),
  ],
};

const prismBody: Body = {
  primary: surface("diamond", 220, 250, 190, 0.08),
  nodes: [],
};

const heartBody: Body = {
  primary: surface("sphere", 145, 155, 130, 1),
  nodes: [
    node(surface("sphere", 125, 125, 115, 1), -50, -40, -30),
    node(surface("sphere", 125, 125, 115, 1), 50, -40, -30),
    node(surface("cone", 180, 185, 140, 0.3, {
      tipRoundness: 0.12,
      baseRoundness: 0.55,
    }), 0, 55, -35, [0, 0, 180]),
  ],
};

const leafBody: Body = {
  primary: surface("diamond", 180, 250, 145, 0.82, { morphRoundness: 0.9 }),
  nodes: [
    node(surface("capsule", 18, 70, 18, 1), 12, -137, -15, [0, 0, -18]),
  ],
};

const snowflakeBody: Body = {
  primary: surface("sphere", 135, 135, 110, 1),
  nodes: radialNodes(6, 55, () => surface("capsule", 25, 150, 25, 1), 130)
    .map((arm) => ({ ...arm, followsHead: false })),
};

const spikeBody: Body = {
  primary: surface("sphere", 175, 175, 150, 1),
  nodes: radialNodes(8, 110, () => surface("cone", 48, 90, 45, 0.12, {
    tipRoundness: 0.08,
    baseRoundness: 0.35,
  })),
};

const starBody: Body = {
  primary: surface("sphere", 150, 150, 125, 1),
  nodes: radialNodes(5, 90, () => surface("cone", 70, 120, 60, 0.18, {
    tipRoundness: 0.1,
    baseRoundness: 0.4,
  })),
};

const thunderboltBody: Body = {
  primary: surface("diamond", 110, 180, 100, 0.06),
  nodes: [
    node(surface("trapezoid", 95, 145, 90, 0.08, {
      topScale: 0.55,
      bottomScale: 1.08,
    }), -38, 48, -35, [0, 0, -26]),
    node(surface("trapezoid", 95, 150, 90, 0.08, {
      topScale: 1.08,
      bottomScale: 0.5,
    }), 38, -52, -35, [0, 0, -26]),
  ],
};

const moodConfigs: MoodConfig[] = [
  { id: "happy", word: "happy", label: "Happy", shape: "circle", state: "happy", face: "happy", color: "#e9ad4a", rgb: "233 173 74", body: circleBody },
  { id: "sad", word: "sad", label: "Sad", shape: "raindrop", state: "sad", face: "sad", color: "#7e93a8", rgb: "126 147 168", body: raindropBody },
  { id: "calm", word: "calm", label: "Calm", shape: "cloud", state: "idle", face: "calm", color: "#79b7a5", rgb: "121 183 165", body: cloudBody },
  { id: "excited", word: "excited", label: "Excited", shape: "prism", state: "excited", face: "happy", color: "#ed806b", rgb: "237 128 107", body: prismBody },
  { id: "love", word: "love", label: "Love", shape: "heart", state: "happy", face: "happy", color: "#df8293", rgb: "223 130 147", body: heartBody },
  { id: "curious", word: "curious", label: "Curious", shape: "leaf", state: "curious", face: "inspecting", color: "#77a96b", rgb: "119 169 107", body: leafBody },
  { id: "angry", word: "angry", label: "Angry", shape: "spikes", state: "angry", face: "squinted", color: "#cf665a", rgb: "207 102 90", body: spikeBody },
  { id: "scared", word: "scared", label: "Scared", shape: "snowflake", state: "scared", face: "surprised", color: "#82b7ce", rgb: "130 183 206", body: snowflakeBody },
  { id: "dreamy", word: "dreamy", label: "Dreamy", shape: "star", state: "drowsy", face: "sleepy", color: "#7395b8", rgb: "115 149 184", body: starBody },
  { id: "playful", word: "playful", label: "Playful", shape: "thunderbolt", state: "playful", face: "happy", color: "#4faeaa", rgb: "79 174 170", body: thunderboltBody },
];

export const avatarMoods: AvatarMood[] = moodConfigs.map(({ body, ...mood }) => ({
  ...mood,
  component: createAvatar({
    ...arceusAvatarData,
    name: `Arceus — ${mood.label}`,
    body,
    colors: { body: mood.color, eyes: "#17211f" },
  }),
}));

const moodPattern = new RegExp(`\\b(${avatarMoods.map((mood) => mood.word).join("|")})\\b`, "gi");

export function moodFromText(text: string): AvatarMood | null {
  let match: RegExpExecArray | null;
  let lastWord = "";
  moodPattern.lastIndex = 0;
  while ((match = moodPattern.exec(text)) !== null) lastWord = match[1].toLowerCase();
  return avatarMoods.find((mood) => mood.word === lastWord) ?? null;
}
