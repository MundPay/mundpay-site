const arFlag = "/assets/bridge/flags/argentina.svg"
const brFlag = "/assets/bridge/flags/brazil.svg"
const clFlag = "/assets/bridge/flags/chile.svg"
const coFlag = "/assets/bridge/flags/colombia.svg"
const crFlag = "/assets/bridge/flags/costa-rica.svg"
const ecFlag = "/assets/bridge/flags/ecuador.svg"
const mxFlag = "/assets/bridge/flags/mexico.svg"
const peFlag = "/assets/bridge/flags/peru.svg"
const mercadopagoLogo = "/assets/bridge/logos/mercado-pago.svg"
const picpayLogo = "/assets/bridge/logos/picpay.svg"
const pixLogo = "/assets/bridge/logos/pix.svg"

export const bridgeFlags = {
  ar: arFlag,
  br: brFlag,
  cl: clFlag,
  co: coFlag,
  cr: crFlag,
  ec: ecFlag,
  mx: mxFlag,
  pe: peFlag,
} as const

export const bridgeLogos = {
  mercadopago: mercadopagoLogo,
  picpay: picpayLogo,
  pix: pixLogo,
} as const
