'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import styled from 'styled-components'
import { Header } from 'src/components/layout/Header'

import {
  listFiles,
  uploadFile,
  deleteFile,
  downloadFile,
  type FileItem,
} from '@services/files'

import { FileGrid } from '@components/files/FileGrid'
import { FileDetailsPanel } from '@components/files/FileDetailsPanel'
import { DeleteConfirmModal } from '@components/files/DeleteConfirmModal'

export default function DashboardPage() {
  const router = useRouter()

  // ===============================
  // Estados principais
  // ===============================
  const [files, setFiles] = useState<FileItem[]>([])
  const [loading, setLoading] = useState(true)

  // Upload
  const [uploading, setUploading] = useState(false)

  // Erros gerais (upload/download/delete)
  const [error, setError] = useState('')

  // Delete (controle de loading + modal)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [fileToDelete, setFileToDelete] = useState<FileItem | null>(null)

  // UI/UX
  const [query, setQuery] = useState('')
  const [selectedFile, setSelectedFile] = useState<FileItem | null>(null)

  const fileInputRef = useRef<HTMLInputElement | null>(null)

  // ===============================
  // Filtro de busca (client-side)
  // ===============================
  const filteredFiles = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return files
    return files.filter(f => f.originalName.toLowerCase().includes(q))
  }, [files, query])

  // ===============================
  // Busca lista de arquivos na API
  // - Também valida seleção atual (se arquivo sumiu, limpa)
  // ===============================
  async function refreshFiles() {
    const data = await listFiles()
    setFiles(data.items)

    setSelectedFile(prev =>
      prev && data.items.some(f => f.id === prev.id) ? prev : null
    )
  }

  // ===============================
  // Protege rota + carrega arquivos ao entrar no dashboard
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

        // Se der erro (ex: 401), limpa sessão e volta pro login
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
  // Abrir seletor de upload (input hidden)
  // ===============================
  function handleClickUpload() {
    setError('')
    fileInputRef.current?.click()
  }

  // ===============================
  // Upload (POST /files)
  // ===============================
  async function handleSelectFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      setUploading(true)
      setError('')

      await uploadFile(file)
      await refreshFiles()

      // Permite selecionar o mesmo arquivo novamente
      e.target.value = ''
    } catch (err: any) {
      console.error(err)
      setError(err?.message ?? 'Erro ao enviar arquivo')
    } finally {
      setUploading(false)
    }
  }

  // ===============================
  // Download (GET /files/{id}/download)
  // ===============================
  async function handleDownload(file: FileItem) {
    try {
      setError('')
      const blob = await downloadFile(file.id)

      // Força download no navegador
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = file.originalName || 'arquivo'
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
    } catch (err: any) {
      console.error(err)
      setError(err?.message ?? 'Erro ao baixar arquivo')
    }
  }

  // ===============================
  // Delete - fluxo em 2 etapas
  // 1) requestDelete: abre modal e guarda o arquivo selecionado
  // 2) confirmDelete: executa o DELETE na API
  // ===============================
  function requestDelete(file: FileItem) {
    setError('')
    setFileToDelete(file)
  }

  function cancelDelete() {
    setFileToDelete(null)
  }

  async function confirmDelete() {
    if (!fileToDelete) return

    try {
      setDeletingId(fileToDelete.id)
      setError('')

      await deleteFile(fileToDelete.id)
      await refreshFiles()

      // Se o arquivo excluído era o selecionado, limpa painel
      setSelectedFile(prev => (prev?.id === fileToDelete.id ? null : prev))

      // Fecha modal
      setFileToDelete(null)
    } catch (err: any) {
      console.error(err)
      setError(err?.message ?? 'Erro ao excluir arquivo')
    } finally {
      setDeletingId(null)
    }
  }

  // ===============================
  // UI
  // ===============================
  if (loading) return <div style={{ padding: 24 }}>Carregando...</div>

  return (
    <>
      <Header />

      <Main>
        <Card>
          {/* Barra superior: busca + upload */}
          <TopBar>
            <SearchInput
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Pesquisar no seu Drive"
            />

            <UploadButton
              type="button"
              onClick={handleClickUpload}
              disabled={uploading}
            >
              {uploading ? 'Enviando...' : 'Novo arquivo'}
            </UploadButton>

            <HiddenInput
              ref={fileInputRef}
              type="file"
              onChange={handleSelectFile}
            />
          </TopBar>

          {/* Mensagens de erro */}
          {error && <ErrorText>{error}</ErrorText>}

          {/* Corpo: lista/grid + painel lateral */}
          <Content>
            <FilesArea>
              {filteredFiles.length === 0 ? (
                <EmptyState>
                  <EmptyIconCircle>
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-6Z"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />
                      <path
                        d="M14 2v6h6"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />
                      <path
                        d="M9 14l6 6M15 14l-6 6"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />
                    </svg>
                  </EmptyIconCircle>

                  <EmptyTitle>Nenhum arquivo encontrado.</EmptyTitle>
                  <EmptySubtitle>
                    Tente alterar os filtros ou fazer upload de um novo arquivo.
                  </EmptySubtitle>
                </EmptyState>
              ) : (
                <FileGrid
                  files={filteredFiles}
                  selectedId={selectedFile?.id ?? null}
                  onSelect={setSelectedFile}
                />
              )}
            </FilesArea>

            {/* Painel lateral (detalhes + ações) */}
            <FileDetailsPanel
              file={selectedFile}
              deleting={!!selectedFile && deletingId === selectedFile.id}
              onDownload={handleDownload}
              onDelete={(id) => {
                // abre o modal usando o arquivo selecionado (mais UX)
                if (!selectedFile) return
                if (selectedFile.id !== id) return
                requestDelete(selectedFile)
              }}
            />
          </Content>
        </Card>
      </Main>

      {/* Modal de confirmação de delete (substitui o confirm/alert) */}
      <DeleteConfirmModal
        open={!!fileToDelete}
        fileName={fileToDelete?.originalName}
        loading={!!fileToDelete && deletingId === fileToDelete.id}
        onCancel={cancelDelete}
        onConfirm={confirmDelete}
      />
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
  gap: ${({ theme }) => theme.padding.p4};
  margin-bottom: ${({ theme }) => theme.padding.p5};
`

const SearchInput = styled.input`
  flex: 1;
  max-width: 520px;
  height: 40px;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.colors.borders.gray};
  background: #0f0f0f;
  color: ${({ theme }) => theme.colors.text.primary};
  padding: 0 ${({ theme }) => theme.padding.p4};
  outline: none;

  &::placeholder {
    color: ${({ theme }) => theme.colors.text.secondary};
  }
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

const Content = styled.div`
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: ${({ theme }) => theme.padding.p6};

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`

const FilesArea = styled.div``

const EmptyState = styled.div`
  min-height: 420px;
  display: grid;
  place-items: center;
  text-align: center;
  padding: ${({ theme }) => theme.padding.p7};
`

const EmptyIconCircle = styled.div`
  width: 140px;
  height: 140px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  margin-bottom: ${({ theme }) => theme.padding.p5};
`

const EmptyTitle = styled.div`
  font-size: 18px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text.primary};
`

const EmptySubtitle = styled.div`
  margin-top: ${({ theme }) => theme.padding.p2};
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text.secondary};
  max-width: 420px;
`
