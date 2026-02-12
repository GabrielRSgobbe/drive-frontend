import { apiFetch } from '@services/api'


export type FileItem = {
  id: string
  originalName: string
  sizeInBytes: number
  contentType: string
  createdAtUtc: string
}

export type ListFilesResponse = {
  items: FileItem[]
}

// ✅ Listar arquivos
export async function listFiles() {
  return apiFetch<ListFilesResponse>('/files', {
    method: 'GET'
  })
}

// ✅ Upload de arquivo
export async function uploadFile(file: File) {
  const formData = new FormData()
  formData.append('file', file) // nome deve bater com o backend

  return apiFetch<void>('/files', {
    method: 'POST',
    body: formData
  })
}

// Deletear arquivo
export async function deleteFile(id: string) {
  return apiFetch<void>(`/files/${id}`, {
    method: 'DELETE',
  })
}


export async function downloadFile(id: string) {
  const baseURL = process.env.NEXT_PUBLIC_API_URL
  const token = localStorage.getItem('token')

  const res = await fetch(`${baseURL}/files/${id}/download`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  if (!res.ok) throw new Error('Erro ao baixar arquivo')

  return res.blob()
}

