'use client'

import { useState } from 'react'
import styled from 'styled-components'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

import { Input } from '@components/ui/Input'
import { Button } from '@components/ui/Button'
import { login } from '@services/auth'

const Page = styled.div`
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: ${({ theme }) => theme.padding.p6};
`

const Card = styled.div`
  width: 100%;
  max-width: 420px;
  background: #0b0b0b;
  border: 1px solid ${({ theme }) => theme.colors.borders.gray};
  border-radius: ${({ theme }) => theme.borderRadius.card};
  padding: ${({ theme }) => theme.padding.p7};
`

const Title = styled.h1`
  margin: 0 0 ${({ theme }) => theme.padding.p2} 0;
  font-size: 28px;
  color: ${({ theme }) => theme.colors.text.primary};
`

const Subtitle = styled.p`
  margin: 0 0 ${({ theme }) => theme.padding.p6} 0;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text.secondary};
`

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.padding.p4};
`

const Footer = styled.div`
  margin-top: ${({ theme }) => theme.padding.p2};
  display: flex;
  justify-content: center;
  gap: ${({ theme }) => theme.padding.p2};
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text.secondary};
`

const StyledLink = styled(Link)`
  color: ${({ theme }) => theme.colors.primary};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`

const ErrorText = styled.p`
  margin: 0;
  font-size: 14px;
  color: #dc2626;
`

export function LoginForm() {
  const router = useRouter()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    try {
      setLoading(true)
      setError('')

      const response = await login({ email, password })


      //Salva Token
      localStorage.setItem('token', response.accessToken)

      //Salva info do suario -> mostrado no Header
      localStorage.setItem('userEmail', email)
      
      //Manda para o dashboard
      router.push('/dashboard')
    } catch (err) {
      setError('Email ou senha inválidos')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Page>
      <Card>
        <Title>Entrar</Title>
        <Subtitle>Acesse com seu e-mail e senha.</Subtitle>

        <Form onSubmit={handleSubmit}>
          <Input
            label="Email"
            name="email"
            type="email"
            placeholder="seuemail@email.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          <Input
            label="Senha"
            name="password"
            type="password"
            placeholder="********"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />

          {error && <ErrorText>{error}</ErrorText>}

          <Button fullWidth type="submit" disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </Button>

      

          <Footer>
            <span>Não tem conta?</span>
            <StyledLink href="/register">Criar conta</StyledLink>
          </Footer>
        </Form>
      </Card>
    </Page>
  )
}
