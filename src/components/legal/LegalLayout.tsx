"use client"

import type { ReactNode } from 'react'
import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SupportNavbar } from '@/components/site/header/SupportNavbar'
import { twMerge } from 'tailwind-merge'
import { defaultLanguage, normalizeLanguage } from '@/lib/site/locales'
import { localizeHref, resolveSiteRoute } from '@/lib/site/routes'
import { LegalFooter } from './LegalFooter'
import { legalRoutes, type LegalRoute } from '@/lib/site/legal-routes'

type LegalLayoutProps = {
  children: ReactNode
}

function LegalSidebarLink({ item }: { item: LegalRoute }) {
  const linkRef = useRef<HTMLAnchorElement>(null)
  const pathname = usePathname()
  const { t, i18n } = useTranslation()
  const locale = normalizeLanguage(i18n.resolvedLanguage) ?? defaultLanguage
  const isActive = resolveSiteRoute(pathname)?.path === "/" + item.path
  const href = localizeHref("/" + item.path, locale)

  useEffect(() => {
    if (isActive && window.innerWidth < 768) {
      linkRef.current?.scrollIntoView({ block: 'nearest', inline: 'center' })
    }
  }, [isActive])

  return (
    <Link
      ref={linkRef}
      href={href}
      aria-current={isActive ? 'page' : undefined}
      className={twMerge(
        'flex h-13 shrink-0 items-center whitespace-nowrap border-l px-5 font-space-grotesk text-[14px] font-bold leading-none tracking-[-0.025em] transition sm:text-[15px] md:w-full md:whitespace-normal',
        isActive
          ? 'border-mundpay-lime bg-mundpay-cream/5 text-mundpay-cream'
          : 'border-transparent text-mundpay-cream/60 hover:bg-mundpay-cream/[0.03] hover:text-mundpay-cream',
      )}
    >
      {t(`legal.routes.${item.translationKey}`)}
    </Link>
  )
}

export function LegalLayout({ children }: LegalLayoutProps) {

  return (
    <main className="min-h-screen bg-mundpay-ink text-mundpay-cream">
      <SupportNavbar kind="legal" />

      <div className="mx-auto grid w-full max-w-[1182px] grid-cols-1 px-5 md:grid-cols-[clamp(216px,24vw,272px)_minmax(0,1fr)] md:px-0">
        <aside>
          <nav className="flex gap-2 overflow-x-auto border-x border-b border-mundpay-cream/[0.02] py-4 md:block md:overflow-visible md:py-0">
            {legalRoutes.map((item) => (
              <LegalSidebarLink key={item.path} item={item} />
            ))}
          </nav>
        </aside>

        <div className="min-w-0 border-r border-mundpay-cream/[0.02]">
          <section className="min-h-[calc(100vh-96px)] px-0 py-12 md:px-10 lg:px-16 min-[1182px]:px-[120px]">
            {children}
          </section>

          <LegalFooter />
        </div>
      </div>
    </main>
  )
}
