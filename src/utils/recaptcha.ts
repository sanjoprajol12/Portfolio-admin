import { apiClient } from '@/services/BaseAPIService'

declare global {
  interface Window {
    grecaptcha?: {
      enterprise: {
        ready: (callback: () => void) => void
        execute: (siteKey: string, options: { action: string }) => Promise<string>
      }
    }
  }
}

let siteKey: Promise<string | null> | undefined

async function load() {
  const { recaptchaSiteKey } = await apiClient.get<{ recaptchaSiteKey: string | null }>('/config')
  if (!recaptchaSiteKey) return null

  await new Promise((resolve, reject) => {
    const script = document.createElement('script')

    script.src = `https://www.google.com/recaptcha/enterprise.js?render=${encodeURIComponent(recaptchaSiteKey)}`
    script.onload = resolve
    script.onerror = reject
    document.head.appendChild(script)
  })
  await new Promise<void>(resolve => window.grecaptcha!.enterprise.ready(resolve))

  return recaptchaSiteKey
}

/**
 * Token for the API's bot check, or undefined when the check is off or Google cannot be reached.
 * The API decides whether a missing token is allowed.
 */
export async function getRecaptchaToken(action: string) {
  try {
    siteKey ??= load()

    const key = await siteKey

    return key ? await window.grecaptcha!.enterprise.execute(key, { action }) : undefined
  }
  catch {
    siteKey = undefined // load again on the next try

    return undefined
  }
}
