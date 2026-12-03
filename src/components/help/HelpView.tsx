import { HelpFooter } from './HelpFooter'
import { HelpHero } from './HelpHero'
import { SupportNavbar } from '@/components/site/header/SupportNavbar'

export function HelpView() {
  return (
    <main className="min-h-screen bg-[#050700] text-[#EAEEE4]">
      <SupportNavbar kind="help" />
      <HelpHero />
      <HelpFooter />
    </main>
  )
}
