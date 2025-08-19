export type MachineStatus = 1 | 0

export type IMachineStatus = {
  event_type: MachineStatus
  durationMs: number
  justification: string
  start: string
  end: string
  reversed: boolean | null
}

export interface IMachineTimelineData {
  activity: IMachineStatus[]
  total: number
}
