'use client'
import styled from 'styled-components'

export function EmptyFiles() {
  return (
    <Wrap>
      <IconCircle>
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
          <path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-6Z" stroke="currentColor" strokeWidth="1.8"/>
          <path d="M14 2v6h6" stroke="currentColor" strokeWidth="1.8"/>
          <path d="M9 14l6 6M15 14l-6 6" stroke="currentColor" strokeWidth="1.8"/>
        </svg>
      </IconCircle>

      <Title>Nenhum arquivo encontrado.</Title>
      <Subtitle>Tente alterar os filtros ou fazer upload de um novo arquivo.</Subtitle>
    </Wrap>
  )
}

const Wrap = styled.div`
  min-height: 420px;
  display: grid;
  place-items: center;
  text-align: center;
  padding: ${({ theme }) => theme.padding.p7};
`

const IconCircle = styled.div`
  width: 140px;
  height: 140px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  margin-bottom: ${({ theme }) => theme.padding.p5};
`

const Title = styled.div`
  font-size: 18px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text.primary};
`

const Subtitle = styled.div`
  margin-top: ${({ theme }) => theme.padding.p2};
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text.secondary};
  max-width: 420px;
`
