import { resolve } from 'node:path'

export const previewAnnotations = (entries: string[] = []) => [
  ...entries,
  resolve(import.meta.dirname, 'image-snapshots.preview.ts'),
]
