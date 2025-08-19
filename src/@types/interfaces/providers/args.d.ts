import {
  IShift,
  IStopGroup,
  IStopGroupSubGroupRelation,
  IStopType,
  ISubStopGroup,
  ISubStopType,
  ITimerange,
  IUser,
} from '@@types/interfaces'

export interface MTBFMTTRArgs {
  id: number
  variant: 'mtbf' | 'mttr'
  from: 'factory' | 'machine'
  period: 'today' | 'week' | '7days' | 'month' | '30days' | 'custom'
  timeRange?: ITimerange
}

export interface MachineTimelineArgs {
  id: number
  day: string
}

export interface IMachineEventsArgs {
  machineId: number
  eventId: string | undefined
  today: string
  shift: IShift
  period: 'today' | 'week' | '7days' | 'month' | '30days' | 'custom'
  timeRange?: ITimerange
}

export interface IMachineStopsPerDayArgs {
  machineId: number
  today: string
  period: 'today' | 'week' | '7days' | 'month' | '30days' | 'custom'
  planned: boolean | 'all'
  shift: IShift
  timeRange?: ITimerange
}

export interface IMachineStopsDetailsArgs extends IMachineEventsArgs {
  notified: boolean | 'all'
}

export interface IMachineShiftsArgs {
  machineId: number
}

export interface ICreateStopGroupArgs {
  name: string
}

export interface IEditStopGroupArgs extends ICreateStopGroupArgs {
  id: ISubStopGroup['id']
}

export interface IDeleteStopGroupArgs {
  id: ISubStopGroup['id']
}

export interface ICreateSubStopGroupArgs extends ICreateStopGroupArgs {}

export interface IEditSubStopGroupArgs extends ICreateSubStopGroupArgs {
  id: ISubStopGroup['id']
}

export interface IDeleteSubStopGroupArgs {
  id: ISubStopGroup['id']
}

export interface ICreateStopTypeArgs {
  name: string
}

export interface IEditStopTypeArgs extends ICreateStopTypeArgs {
  id: IStopType['id']
}

export interface IDeleteStopTypeArgs {
  id: IStopType['id']
}

export interface ICreateSubStopTypeArgs extends ICreateStopTypeArgs {}

export interface IEditSubStopTypeArgs extends ICreateSubStopTypeArgs {
  id: ISubStopType['id']
}

export interface IDeleteSubStopTypeArgs {
  id: ISubStopType['id']
}

export interface ICreateStopGroupSubGroupRelationArgs {
  machineId: number
  groupId: string
  subGroupId: string
}

export interface IDeleteStopGroupSubGroupRelationArgs {
  relationId: number
}

export interface ICreateStopTypeSubTypeRelationArgs {
  machineId: number
  typeId: IStopType['id']
  subTypeId: ISubStopType['id']
  machineGroupId: IStopGroupSubGroupRelation['id']
}

export interface IDeleteStopTypeSubTypeRelationArgs {
  relationId: number
}

export interface ICreateScheduledStopArgs {
  name: string
  start: string
  duration: number
  stopTypeId: number
  machineId: number
  userId: IUser['id']
}

export interface IEditScheduledStopArgs extends ICreateScheduledStopArgs {
  id: number
}

export interface IDeleteScheduledStopArgs {
  machineId: number
  id: number
}

export interface ICreateInformStopArgs {
  stopId: number
  groupId: IStopGroup['id']
  subGroupId: ISubStopGroup['id']
  typeId: IStopType['id']
  subTypeId: ISubStopType['id']
  justification: string
}

export interface ICreateInformScheduledStopArgs {
  stopId: number
  scheduledStopId: number
}

export interface ICreateDivideStopArgs {
  machineId: number
  stopId: number
  chunks: { start: string; end: string }[]
}

export interface IGetStopGroupSubGroupRelationsArgs {
  machineId: number
}

export interface IGetStopTypeSubTypeRelationsArgs {
  machineId: number
}

export interface IGetScheduledStopsArgs {
  machineId: number
  bound?: boolean
}

export interface IGetMachineTypeStopTypesArgs {
  machineId: number
}
