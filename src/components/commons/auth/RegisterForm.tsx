'use client'

import { useState } from 'react'
import styled from 'styled-components'
import Link from 'next/link'
import { Input } from '@components/ui/Input'
import { Button } from '@components/ui/Button'
import { register } from '@services/auth'
import { useRouter } from 'next/navigation'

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
  margin-top: ${({ theme }) => theme.padding.p5};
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

export function RegisterForm() {
  const router = useRouter()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

    async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    try {
      setLoading(true)
      setError('')

      await register({ name, email, password })

      // Após registrar, redireciona para login
      router.push('/login')
    } catch (err: any) {
      console.error('REGISTER ERROR:', err)
      setError(err?.message ?? 'Erro ao criar conta')
    } finally {
      setLoading(false)
    }
  }


  return (
    <Page>
      <Card>
        <Title>Criar conta</Title>
        <Subtitle>Preencha os dados para criar sua conta.</Subtitle>

        <Form onSubmit={handleSubmit}>
          <Input
            label="Nome"
            name="name"
            placeholder="Seu nome"
            value={name}
            onChange={e => setName(e.target.value)}
          />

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

          <Button fullWidth type="submit" disabled={loading}>
            {loading ? 'Criando conta...' : 'Criar conta'}
            {error && <p style={{ color: 'red', fontSize: 14 }}>{error}</p>}
          </Button>
        </Form>

        <Footer>
          <span>Já tem conta?</span>
          <StyledLink href="/login">Entrar</StyledLink>
        </Footer>
      </Card>
    </Page>
  )
}
