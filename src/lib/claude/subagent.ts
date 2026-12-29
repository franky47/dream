import path from 'node:path'

export function isSubagentPath(filePath: string): boolean {
  return filePath.split(path.sep).includes('subagents')
}

export function isSubagentTranscript(filePath: string): boolean {
  return (
    isSubagentPath(filePath) &&
    /^agent-.*\.jsonl$/.test(path.basename(filePath))
  )
}

export function subagentMetadataPath(transcriptPath: string): string {
  return transcriptPath.replace(/\.jsonl$/, '.meta.json')
}
