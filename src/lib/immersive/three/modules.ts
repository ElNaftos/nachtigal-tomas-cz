export type Vec3 = readonly [number, number, number];

export type ModuleDefinition = {
  id: number;
  closedPosition: Vec3;
  openedPosition: Vec3;
  closedRotation: Vec3;
  openedRotation: Vec3;
  scale: Vec3;
  tone: number;
};

const columns = 4;
const rows = 4;
const layers = 2;

export const moduleDefinitions: ModuleDefinition[] = Array.from(
  { length: 28 },
  (_, id) => {
    const column = id % columns;
    const row = Math.floor(id / columns) % rows;
    const layer = Math.floor(id / (columns * rows)) % layers;
    const seed = ((id * 37) % 17) / 17;
    const angle = id * 2.39996;
    const radius = 3.5 + (id % 5) * 0.42;
    const isWide = id % 7 === 0;
    const isTall = id % 6 === 0;

    return {
      id,
      closedPosition: [
        (column - 1.5) * 0.84 + (layer ? 0.18 : -0.12),
        (row - 1.5) * 0.82,
        layer * 0.76 - 0.38 + seed * 0.16,
      ],
      openedPosition: [
        Math.cos(angle) * radius,
        Math.sin(angle * 0.73) * 2.85,
        Math.sin(angle) * radius * 0.52,
      ],
      closedRotation: [0, 0, 0],
      openedRotation: [
        angle * 0.23,
        angle * 0.16,
        (seed - 0.5) * 1.2,
      ],
      scale: [
        isWide ? 1.65 : 0.7 + seed * 0.28,
        isTall ? 1.55 : 0.7 + ((id * 5) % 11) / 35,
        0.62 + ((id * 3) % 7) / 24,
      ],
      tone: id % 5,
    };
  },
);

export const projectModuleId = 10;
