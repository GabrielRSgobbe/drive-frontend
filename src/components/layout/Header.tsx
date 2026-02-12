'use client'

import styled from 'styled-components'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import SoftableLogo from '../../assets/imagens/SoftableLogo.png'

const Wrapper = styled.header`
  width: 100%;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borders.gray};
  background: #0b0b0b;
`

const Content = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.padding.p4} ${({ theme }) => theme.padding.p6};

  display: flex;
  align-items: center;
  justify-content: space-between;
`

const Brand = styled.div`
  display: flex;
  align-items: center;
`

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.padding.p4};
`

const User = styled.div`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text.secondary};
`

const Logout = styled.button`
  border: 1px solid ${({ theme }) => theme.colors.borders.gray};
  background: transparent;
  color: ${({ theme }) => theme.colors.text.primary};
  padding: ${({ theme }) => theme.padding.p2} ${({ theme }) => theme.padding.p4};
  border-radius: ${({ theme }) => theme.borderRadius.button};
  cursor: pointer;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`

export function Header() {
  const router = useRouter()
  const email =
    typeof window !== 'undefined' ? localStorage.getItem('userEmail') : ''

  function handleLogout() {
    localStorage.removeItem('token')
    localStorage.removeItem('userEmail')
    router.replace('/login')
  }

  return (
    <Wrapper>
      <Content>
        <Brand>
          <img
            src="/softable.png"
            alt='Softable'
            height={60}
            style={{display: 'block'}}
          />
        </Brand>

        <Right>
          <User>{email ? `Logado como: ${email}` : ''}</User>
          <Logout onClick={handleLogout}>Sair</Logout>
        </Right>
      </Content>
    </Wrapper>
  )
}
