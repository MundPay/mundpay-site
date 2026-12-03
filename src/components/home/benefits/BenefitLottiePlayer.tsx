import { useEffect, useRef } from 'react'
import LottieModule from 'lottie-react'
import type { LottieComponentProps } from 'lottie-react'
import type { LottieRefCurrentProps } from 'lottie-react'

const Lottie = (LottieModule as unknown as { default?: typeof LottieModule }).default ?? LottieModule
const benefitLottieSpeed = 0.82

export type BenefitLottieProps = Omit<
  LottieComponentProps,
  'autoplay' | 'loop' | 'rendererSettings' | 'lottieRef'
>

export function BenefitLottiePlayer({ onDOMLoaded, ...props }: BenefitLottieProps) {
  const lottieRef = useRef<LottieRefCurrentProps | null>(null)

  useEffect(() => {
    lottieRef.current?.setSpeed(benefitLottieSpeed)
  }, [])

  return (
    <Lottie
      autoplay
      loop
      lottieRef={lottieRef}
      onDOMLoaded={(event) => {
        lottieRef.current?.setSpeed(benefitLottieSpeed)
        onDOMLoaded?.(event)
      }}
      rendererSettings={{
        preserveAspectRatio: 'xMidYMid slice',
      }}
      {...props}
    />
  )
}
