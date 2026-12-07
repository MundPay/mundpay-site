"use client"

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'
import { splitLocalePath } from '@/lib/site/locales'

const CRISP_SCRIPT_ID = 'crisp-chat-script'
const CRISP_WEBSITE_ID = 'c58c684b-c56b-4e49-b875-a44d465e7878'

export function CrispChat({ websiteId = CRISP_WEBSITE_ID }: { websiteId?: string }) {
  const { path } = splitLocalePath(usePathname())
  const enabled = path !== '/diagnostico'

  useEffect(() => {
    if (enabled) initializeCrisp(websiteId)
  }, [enabled, websiteId])
  return null
}

function initializeCrisp(websiteId: string) {
  if (!websiteId) return
  window.$crisp = window.$crisp ?? []
  window.CRISP_WEBSITE_ID = websiteId

  if (document.getElementById(CRISP_SCRIPT_ID)) {
    return
  }

  const script = document.createElement('script')

  script.id = CRISP_SCRIPT_ID
  script.src = 'https://client.crisp.chat/l.js'
  script.async = true

  document.head.appendChild(script)
}
