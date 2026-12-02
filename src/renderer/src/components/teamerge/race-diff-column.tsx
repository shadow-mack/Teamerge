import React from 'react'
import { cn } from '@/lib/utils'
import { translate } from '@/i18n/i18n'

/** One race attempt's unified diff for the selected file, with the git header lines dropped. */
export function RaceDiffColumn({ diff }: { diff: string }): React.JSX.Element {
  if (!diff.trim()) {
    return (
      <div className="flex h-full items-center justify-center p-6 text-xs text-muted-foreground">
        {translate('auto.components.teamerge.TeamRacesSection.4c6293c5ac', 'Untouched')}
      </div>
    )
  }
  return (
    <pre className="overflow-auto scrollbar-sleek font-mono text-[11.5px] leading-[18px]">
      {diff
        .split('\n')
        .filter((line) => !/^(diff --git|index |--- |\+\+\+ |new file|deleted file)/.test(line))
        .map((line, i) => (
          <div
            key={i}
            className={cn(
              'px-2.5 whitespace-pre',
              line.startsWith('+') && 'bg-[var(--diff-added-background)]',
              line.startsWith('-') && 'bg-[var(--diff-removed-background)]',
              line.startsWith('@@') && 'bg-primary/6 text-muted-foreground'
            )}
          >
            {line || ' '}
          </div>
        ))}
    </pre>
  )
}
