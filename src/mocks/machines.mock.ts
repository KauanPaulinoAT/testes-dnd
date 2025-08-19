import type { IMachine } from "../@types/interfaces/"

export const machinesMock: IMachine[] = [
  { id: 1, name: "Compressor A", status: 0, type: "Compressor" },
  { id: 2, name: "Esteira B", status: 1, type: "Transportadora" },
  { id: 3, name: "Robô C", status: 2, type: "Robótica" },
  { id: 4, name: "Forno D", status: 3, type: "Térmico" },
  { id: 5, name: "Prensa E", status: 1, type: "Mecânica" },
  { id: 6, name: "Cortadora F", status: 2, type: "Corte" },
  { id: 7, name: "Injetora G", status: 0, type: "Plástico" },
  { id: 8, name: "Empacotadora H", status: 3, type: "Embalagem" },
  { id: 9, name: "Misturador I", status: 1, type: "Químico" },
  { id: 10, name: "Fresadora J", status: 2, type: "Usinagem" },
]
