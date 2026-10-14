export const ElectricalComponentType = {
  Resistor: "resistor",
  Capacitor: "capacitor",
  Bulb: "bulb",
  Inductor: "inductor",
  Battery: "battery",
  Board: "board",
} as const;

export type ElectricalComponentType =
  (typeof ElectricalComponentType)[keyof typeof ElectricalComponentType];

export type ElectricalComponentData = {
  value?: number;
  type?: ElectricalComponentType;
  rotation?: number;
};
