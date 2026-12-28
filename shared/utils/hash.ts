import { hash } from 'ohash'

export function hashText(text: string): string {
  return hash(text)
}
