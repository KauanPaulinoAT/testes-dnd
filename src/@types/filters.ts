export type Period =
  | 'today'
  | 'week'
  | '7days'
  | 'month'
  | '30days'
  | 'custom'
  | 'shift'

export type Pagination = {
  page?: number
  limit?: number
}
