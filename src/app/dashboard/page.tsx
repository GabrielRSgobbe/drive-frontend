'use client'

import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { listFiles, FileItem, uploadFile, deleteFile } from '@services/files'
import { Header } from 'src/components/layout/Header'
import styled from 'styled-components'

export default function DashboardPage() {
  const router = useRouter()

  const [files, setFiles] = useState<FileItem[]>([])
  const [loading, setLoading] = useState(true)

  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState('')

  const [deletingId, setDeletingId] = useState<string | null>(null)

  const fileInputRef = useRef<HTMLInputElement | null>(null)

  // ===============================
  // Recarregar lista de arquivos
  // ===============================
  async function refreshFiles() {
    const data = await listFiles()
    setFiles(data.items)
  }

  // ===============================
  // Verifica token e carrega arquivos
  // ===============================
  useEffect(() => {
    const token = localStorage.getItem('token')

    if (!token) {
      router.replace('/login')
      return
    }

    async function loadFiles() {
      try {
        await refreshFiles()
      } catch (err) {
        console.error(err)

        localStorage.removeItem('token')
        localStorage.removeItem('userEmail')
        router.replace('/login')
      } finally {
        setLoading(false)
      }
    }

    loadFiles()
  }, [router])

  // ===============================
  // Abrir seletor de arquivo
  // ===============================
  function handleClickUpload() {
    setUploadError('')
    fileInputRef.current?.click()
  }

  // ===============================
  // Enviar arquivo
  // ===============================
  async function handleSelectFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      setUploading(true)
      setUploadError('')

      await uploadFile(file)

      // Recarrega lista após upload
      await refreshFiles()

      // permite selecionar o mesmo arquivo novamente
      e.target.value = ''
    } catch (err: any) {
      console.error(err)
      setUploadError(err?.message ?? 'Erro ao enviar arquivo')
    } finally {
      setUploading(false)
    }
  }

  // ===============================
  // Excluir arquivo
  // ===============================
  async function handleDelete(fileId: string) {
    const ok = confirm('Deseja realmente excluir este arquivo?')
    if (!ok) return

    try {
      setDeletingId(fileId)
      setUploadError('')

      await deleteFile(fileId)

      // Recarrega lista após delete
      await refreshFiles()
    } catch (err: any) {
      console.error(err)
      setUploadError(err?.message ?? 'Erro ao excluir arquivo')
    } finally {
      setDeletingId(null)
    }
  }

  if (loading) return <div style={{ padding: 24 }}>Carregando...</div>

  return (
    <>
      <Header />

      <Main>
        <Card>
          <TopBar>
            <Title>Seus arquivos</Title>

            <UploadButton
              type="button"
              onClick={handleClickUpload}
              disabled={uploading}
            >
              {uploading ? 'Enviando...' : 'Upload'}
            </UploadButton>

            <HiddenInput
              ref={fileInputRef}
              type="file"
              onChange={handleSelectFile}
            />
          </TopBar>

          {uploadError && <ErrorText>{uploadError}</ErrorText>}

          {files.length === 0 ? (
            <Empty>Nenhum arquivo encontrado.</Empty>
          ) : (
            files.map(file => (
              <FileRow key={file.id}>
                <FileInfo>
                  <FileName>{file.originalName}</FileName>
                  <FileMeta>
                    {file.contentType} • {file.sizeInBytes} bytes
                  </FileMeta>
                </FileInfo>

                <Actions>
                  <DeleteButton
                    type="button"
                    onClick={() => handleDelete(file.id)}
                    disabled={deletingId === file.id}
                  >
                    {deletingId === file.id ? 'Excluindo...' : 'Excluir'}
                  </DeleteButton>
                </Actions>
              </FileRow>
            ))
          )}
        </Card>
      </Main>
    </>
  )
}

// ===============================
// STYLES
// ===============================

const Main = styled.main`
  max-width: 1100px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.padding.p6};
`

const Card = styled.div`
  border: 1px solid ${({ theme }) => theme.colors.borders.gray};
  border-radius: ${({ theme }) => theme.borderRadius.card};
  background: #0b0b0b;
  padding: ${({ theme }) => theme.padding.p6};
`

const TopBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${({ theme }) => theme.padding.p5};
`

const Title = styled.h1`
  margin: 0;
  font-size: 22px;
  color: ${({ theme }) => theme.colors.text.primary};
`

const UploadButton = styled.button`
  border: 0;
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  padding: ${({ theme }) => theme.padding.p3} ${({ theme }) => theme.padding.p5};
  border-radius: ${({ theme }) => theme.borderRadius.button};
  cursor: pointer;
  transition: 0.2s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.hover};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`

const HiddenInput = styled.input`
  display: none;
`

const ErrorText = styled.p`
  margin: 0 0 ${({ theme }) => theme.padding.p5} 0;
  color: #dc2626;
  font-size: 14px;
`

const Empty = styled.p`
  color: ${({ theme }) => theme.colors.text.secondary};
`

const FileRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${({ theme }) => theme.padding.p3} 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borders.gray};

  &:last-child {
    border-bottom: none;
  }
`

const FileInfo = styled.div`
  display: flex;
  flex-direction: column;
`

const FileName = styled.span`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text.primary};
`

const FileMeta = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.text.secondary};
`

const Actions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.padding.p3};
`

const DeleteButton = styled.button`
  background: transparent;
  border: 1px solid #dc2626;
  color: #dc2626;
  padding: ${({ theme }) => theme.padding.p2} ${({ theme }) => theme.padding.p4};
  border-radius: ${({ theme }) => theme.borderRadius.button};
  cursor: pointer;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`
