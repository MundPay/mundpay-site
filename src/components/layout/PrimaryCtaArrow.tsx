const heroCtaArrow = "/assets/home/hero/hero-cta-arrow.svg"

export function PrimaryCtaArrow() {
  return (
    <span aria-hidden="true" className="relative size-6 shrink-0 overflow-hidden">
      <span className="absolute inset-0 flex w-14 -translate-x-8 items-center gap-2 transition-transform duration-[280ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-0">
        <HomeAssetImage src={heroCtaArrow} alt="" className="size-6 shrink-0" />
        <HomeAssetImage src={heroCtaArrow} alt="" className="size-6 shrink-0" />
      </span>
    </span>
  )
}import { HomeAssetImage } from '@/components/home/HomeAssetImage'

