import BaseAPIService from '@/services/BaseAPIService'
import type { APIResponseOk } from '@/types/APIResponse'

// A project's screenshot, uploaded to and removed from an existing project
export default class ProjectImageService extends BaseAPIService {
  constructor() {
    super('admin/projects')
  }

  upload(id: string, file: File) {
    const formData = new FormData()

    formData.append('photo', file)

    return this.post<{ imageUrl: string }>(formData, `${encodeURIComponent(id)}/image`)
  }

  remove(id: string) {
    return this.delete<APIResponseOk>(`${encodeURIComponent(id)}/image`)
  }
}
