export type BoxColor = 'red' | 'blue' | 'green' | 'yellow'

export type CanvasId
  = | 'model'
    | 'desirability'
    | 'viability'
    | 'feasibility'
    | 'offer'
    | 'plan'

/** [first grid line, number of tracks] */
export type GridPlacement = [start: number, span: number]

export interface BoxDefinition {
  id: string
  number: number
  title: string
  color: BoxColor
  column: GridPlacement
  row: GridPlacement
}

export interface CanvasDefinition {
  id: CanvasId
  title: string
  columns: number
  rows: number
  boxes: BoxDefinition[]
}

/** "canvasId.boxId" */
export type BoxReference = `${CanvasId}.${string}`

/** When the box `when` changes, the box `check` asks for attention. One-way. */
export interface BoxLink {
  when: BoxReference
  check: BoxReference
}
