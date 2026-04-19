import { createDarkTheme, createLightTheme, BrandVariants } from '@fluentui/react-components'

const icmbio: BrandVariants = {
  10: '#020E06', 20: '#07240E', 30: '#0C3A17', 40: '#115020',
  50: '#176629', 60: '#1B7C33', 70: '#1E8F3B', 80: '#23A345',
  90: '#28B84F', 100: '#2DCE5A', 110: '#3FD66A', 120: '#59DC7D',
  130: '#74E391', 140: '#90EAA5', 150: '#ACF0BA', 160: '#CAF5CF',
}

export const temaClaro = createLightTheme(icmbio)
export const temaEscuro = createDarkTheme(icmbio)
