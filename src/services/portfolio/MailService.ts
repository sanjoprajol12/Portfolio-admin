import BaseAPIService from '@/services/BaseAPIService'
import type { MailStatus } from '@/types/portfolio'

// Email notifications for contact-form messages
export default class MailService extends BaseAPIService {
  constructor() {
    super('admin')
  }

  status() {
    return this.get<MailStatus>('mail-status')
  }

  sendTest() {
    return this.post<{ ok: boolean, to: string }>({}, 'mail-test')
  }
}
