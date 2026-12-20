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

export const ElectricalComponentState = {
  Add: "add",
  NotAdd: "notAdd",
};

export type ElectricalComponentState =
  (typeof ElectricalComponentState)[keyof typeof ElectricalComponentState];

export type ElectricalComponentData = {
  value?: number;
  type?: ElectricalComponentType;
  rotation?: number;
  state?: ElectricalComponentState;
  isAttachedToGroup?: boolean;
  visible?: boolean;
  connectable?: boolean;
};

export enum HistoryAction {
  AddNode = "addNode",
  RemoveNode = "removeNode",
  AddEdge = "addEdage",
  RemoveEdge = "removeEdge",
}
