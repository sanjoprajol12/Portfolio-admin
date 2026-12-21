import BaseAPIService from '@/services/BaseAPIService'
import type { Overview, Site } from '@/types/portfolio'

export default class SiteService extends BaseAPIService {
  constructor() {
    super('admin')
  }

  overview() {
    return this.get<Overview>('overview')
  }

  show() {
    return this.get<Site | null>('site')
  }

  /**
   * Send only the fields on your form, grouped as the API returns them, e.g.
   * { hero: { eyebrow } }. The server updates just those paths, so the uploaded photo in
   * hero.photoUrl and every other field stay as they are.
   */
  update(fields: Record<string, unknown>) {
    return this.put<Site>(fields, 'site')
  }

  uploadPhoto(file: File) {
    const formData = new FormData()

    formData.append('photo', file)

    return this.post<{ photoUrl: string }>(formData, 'upload')
  }
}
