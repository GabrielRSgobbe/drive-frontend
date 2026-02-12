'use client'

import styled from 'styled-components'

type Props = {
  open: boolean
  fileName?: string
  loading?: boolean
  onConfirm: () => void
  onCancel: () => void
}

export function DeleteConfirmModal({
  open,
  fileName,
  loading,
  onConfirm,
  onCancel,
}: Props) {
  if (!open) return null

  return (
    <Overlay>
      <Modal>
        <Title>Excluir arquivo</Title>

        <Message>
          Tem certeza que deseja excluir{' '}
          <strong>{fileName}</strong>?
        </Message>

        <Actions>
          <CancelButton onClick={onCancel} disabled={loading}>
            Cancelar
          </CancelButton>

          <DeleteButton onClick={onConfirm} disabled={loading}>
            {loading ? 'Excluindo...' : 'Excluir'}
          </DeleteButton>
        </Actions>
      </Modal>
    </Overlay>
  )
}

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: grid;
  place-items: center;
  z-index: 1000;
`

const Modal = styled.div`
  width: 100%;
  max-width: 420px;
  background: #111;
  border: 1px solid ${({ theme }) => theme.colors.borders.gray};
  border-radius: ${({ theme }) => theme.borderRadius.card};
  padding: ${({ theme }) => theme.padding.p6};
`

const Title = styled.h2`
  margin: 0 0 ${({ theme }) => theme.padding.p3} 0;
  color: ${({ theme }) => theme.colors.text.primary};
`

const Message = styled.p`
  margin: 0 0 ${({ theme }) => theme.padding.p6} 0;
  color: ${({ theme }) => theme.colors.text.secondary};
`

const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.padding.p3};
`

const CancelButton = styled.button`
  background: transparent;
  border: 1px solid ${({ theme }) => theme.colors.borders.gray};
  color: ${({ theme }) => theme.colors.text.primary};
  padding: ${({ theme }) => theme.padding.p2} ${({ theme }) => theme.padding.p4};
  border-radius: ${({ theme }) => theme.borderRadius.button};
  cursor: pointer;
`

const DeleteButton = styled.button`
  background: #dc2626;
  border: none;
  color: white;
  padding: ${({ theme }) => theme.padding.p2} ${({ theme }) => theme.padding.p4};
  border-radius: ${({ theme }) => theme.borderRadius.button};
  cursor: pointer;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`
