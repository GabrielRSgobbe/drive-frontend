'use client'

import styled from 'styled-components'
import type { FileItem } from '@services/files'
import { FiDownload, FiTrash2, FiFileText } from 'react-icons/fi'

type Props = {
  file: FileItem | null
  deleting: boolean
  onDownload: (file: FileItem) => void
  onDelete: (id: string) => void
}

export function FileDetailsPanel({ file, deleting, onDownload, onDelete }: Props) {
  return (
    <SidePanel>
      {!file ? (
        <SideEmpty>
          <SideEmptyTitle>Selecione um arquivo</SideEmptyTitle>
          <SideEmptySubtitle>
            Clique em um arquivo para ver detalhes e ações.
          </SideEmptySubtitle>
        </SideEmpty>
      ) : (
        <>
          <SideHeader>
            <BigFileIcon>
              <FiFileText size={28} />
            </BigFileIcon>

            <SideFileName title={file.originalName}>
              {file.originalName}
            </SideFileName>
          </SideHeader>
          
          <SideActions>
            <IconSquare
                type="button"
                onClick={() => onDownload(file)}
                title="Download"
            >
                <FiDownload size={20} />
            </IconSquare>

            <IconSquare
                type="button"
                onClick={() => onDelete(file.id)}
                disabled={deleting}
                title="Excluir"
            >
                <FiTrash2 size={20} />
            </IconSquare>
            </SideActions>

          <SideDivider />

          <SideInfo>
            <InfoRow>
              <InfoLabel>Tipo do arquivo</InfoLabel>
              <InfoValue>{file.contentType}</InfoValue>
            </InfoRow>

            <InfoRow>
              <InfoLabel>Criado em</InfoLabel>
              <InfoValue>{new Date(file.createdAtUtc).toLocaleDateString('pt-BR')}</InfoValue>
            </InfoRow>

            <InfoRow>
              <InfoLabel>Tamanho</InfoLabel>
              <InfoValue>{file.sizeInBytes} bytes</InfoValue>
            </InfoRow>
          </SideInfo>
        </>
      )}
    </SidePanel>
  )
}

const SidePanel = styled.aside`
  border: 1px solid ${({ theme }) => theme.colors.borders.gray};
  border-radius: ${({ theme }) => theme.borderRadius.card};
  background: #0b0b0b;
  padding: ${({ theme }) => theme.padding.p6};
  height: fit-content;
  position: sticky;
  top: 92px;

  @media (max-width: 980px) {
    position: static;
  }
`

const SideEmpty = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.padding.p2};
`

const SideEmptyTitle = styled.div`
  color: ${({ theme }) => theme.colors.text.primary};
  font-weight: 700;
`

const SideEmptySubtitle = styled.div`
  color: ${({ theme }) => theme.colors.text.secondary};
  font-size: 13px;
`

const SideHeader = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${({ theme }) => theme.padding.p3};
`

const SideFileName = styled.div`
  font-size: 16px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text.primary};
  line-height: 1.2;
`

const SideActions = styled.div`
  margin-top: ${({ theme }) => theme.padding.p5};
  display: flex;
  gap: ${({ theme }) => theme.padding.p3};
`

const SideDivider = styled.div`
  margin: ${({ theme }) => theme.padding.p5} 0;
  border-top: 1px solid ${({ theme }) => theme.colors.borders.gray};
`

const SideInfo = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.padding.p4};
`

const InfoRow = styled.div`
  display: grid;
  gap: 6px;
`

const InfoLabel = styled.div`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.text.secondary};
`

const InfoValue = styled.div`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text.primary};
`

const IconSquare = styled.button`
  width: 48px;
  height: 48px;
  border-radius: 8px;
  background: #2a2a2a;
  border: 1px solid ${({ theme }) => theme.colors.borders.gray};
  color: ${({ theme }) => theme.colors.text.primary};
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: 0.2s ease;

  &:hover {
    background: #3a3a3a;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`

const BigFileIcon = styled.div`
  color: ${({ theme }) => theme.colors.text.secondary};
  display: flex;
  align-items: center;
`

