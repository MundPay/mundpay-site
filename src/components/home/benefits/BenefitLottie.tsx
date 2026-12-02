"use client"

import dynamic from 'next/dynamic'

export const BenefitLottie = dynamic(() => import('./BenefitLottiePlayer').then(({ BenefitLottiePlayer }) => BenefitLottiePlayer), { ssr: false })
