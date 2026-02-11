import { DefaultTheme } from 'styled-components'

export const theme: DefaultTheme = {
  colors: {
    primary: '#1B74FF',    // Azul principal   
    white: '#ffffff',
    black: '#000000',
    hover: '#0a59a8',
    text: {
      primary: '#FFFFFF',
      secondary: '#A0A0A0'
    },
    borders: {
      gray: '#404040'
    }
  },

  padding: {
    p1: '4px',
    p2: '8px',
    p3: '12px',
    p4: '16px',
    p5: '20px',
    p6: '24px',
    p7: '32px',
    p8: '40px'
  },

  borderRadius: {
    button: '8px',
    card: '12px',
    input: '6px',
    modal: '16px',
    none: '0'
  }
}
