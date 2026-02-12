'use client'

import styled from 'styled-components'
import type { FileItem } from '@services/files'
import { FileCard } from './FileCard'

type Props = {
  files: FileItem[]
  selectedId: string | null
  onSelect: (file: FileItem) => void
}

export function FileGrid({ files, selectedId, onSelect }: Props) {
  return (
    <Grid>
      {files.map(file => (
        <FileCard
          key={file.id}
          file={file}
          selected={selectedId === file.id}
          onClick={() => onSelect(file)}
        />
      ))}
    </Grid>
  )
}

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: ${({ theme }) => theme.padding.p4};

  @media (max-width: 980px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`
