'use client'

import styled from 'styled-components'

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string
  error?: string
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.padding.p2};
`

const Label = styled.label`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text.secondary};
`

const Field = styled.input`
  padding: ${({ theme }) => theme.padding.p3};
  border-radius: ${({ theme }) => theme.borderRadius.input};
  border: 1px solid ${({ theme }) => theme.colors.borders.gray};
  outline: none;

  background: transparent;
  color: ${({ theme }) => theme.colors.text.primary};

  &::placeholder {
    color: ${({ theme }) => theme.colors.text.secondary};
  }

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`


const ErrorText = styled.span`
  font-size: 12px;
  color: #dc2626;
`

export function Input({ label, error, id, ...props }: InputProps) {
  const inputId = id ?? props.name

  return (
    <Wrapper>
      {label && inputId && <Label htmlFor={inputId}>{label}</Label>}
      <Field id={inputId} {...props} />
      {error && <ErrorText>{error}</ErrorText>}
    </Wrapper>
  )
}
