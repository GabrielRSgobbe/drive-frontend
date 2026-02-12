'use client'

import styled from 'styled-components'
import type { FileItem } from '@services/files'
import { FiFileText } from 'react-icons/fi'

type Props = {
  file: FileItem
  selected?: boolean
  onClick?: () => void
}

export function FileCard({ file, selected = false, onClick }: Props) {
return (
  <Card $selected={selected} onClick={onClick} role="button" tabIndex={0}>
    <TopRow>
      <FileIcon>
        <FiFileText size={16} />
      </FileIcon>

      <Title title={file.originalName}>
        {file.originalName}
      </Title>
    </TopRow>

    <Meta>
      {new Date(file.createdAtUtc).toLocaleDateString('pt-BR')}
    </Meta>
  </Card>
)

}

const Card = styled.div<{ $selected: boolean }>`
  border: 1px solid ${({ theme }) => theme.colors.borders.gray};
  border-radius: ${({ theme }) => theme.borderRadius.card};
  background: #0b0b0b;
  padding: ${({ theme }) => theme.padding.p4};
  cursor: pointer;
  transition: 0.15s ease;

  ${({ $selected, theme }) =>
    $selected
      ? `border-color: ${theme.colors.primary}; box-shadow: 0 0 0 1px ${theme.colors.primary};`
      : ''}

  &:hover {
    transform: translateY(-1px);
  }
`

const Title = styled.div`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text.primary};
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

const Meta = styled.div`
  margin-top: ${({ theme }) => theme.padding.p2};
  font-size: 12px;
  color: ${({ theme }) => theme.colors.text.secondary};
`
const TopRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.padding.p2};
`

const FileIcon = styled.div`
  color: ${({ theme }) => theme.colors.text.secondary};
  display: flex;
  align-items: center;
`
