import boxLinksConfig from '../../config/box-links.json'
import type { BoxLink, BoxReference } from '../types/config'
import { canvasDefinitions } from './canvases'

const knownReferences = new Set<string>(
  canvasDefinitions.flatMap(canvas => canvas.boxes.map(box => `${canvas.id}.${box.id}`)),
)

export function parseBoxLinks(links: Record<string, string>[]): BoxLink[] {
  return links.map((link) => {
    const { when, check } = link
    if (Object.keys(link).length !== 2 || !when || !check || !knownReferences.has(when) || !knownReferences.has(check)) {
      throw new Error(`Invalid box link in config/box-links.json: ${JSON.stringify(link)}`)
    }
    return { when: when as BoxReference, check: check as BoxReference }
  })
}

export const boxLinks: BoxLink[] = parseBoxLinks(boxLinksConfig)
