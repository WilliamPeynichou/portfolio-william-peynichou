import { CanvasTexture, SRGBColorSpace } from 'three'

export const VIOLET = '#910aff'
export const WHITE = '#f4f4f6'
export const GRAPHITE = '#2b2b33'
export const COAL = '#141418'

// Générateur pseudo-aléatoire : la même figure à chaque visite.
export function seeded(seed) {
  let state = seed
  return () => {
    state = (state * 16807) % 2147483647
    return state / 2147483647
  }
}

// Objet 3D cliquable. Un glissé pour tourner la figure ne compte pas comme un clic.
export const clickable = action => ({
  onClick: event => {
    event.stopPropagation()
    if (event.delta < 6) action()
  },
  onPointerOver: event => {
    event.stopPropagation()
    event.nativeEvent.target.style.cursor = 'pointer'
  },
  onPointerOut: event => {
    event.nativeEvent.target.style.cursor = ''
  },
})

// Texte dessiné sur une texture, pour les numéros posés sur les objets.
export function textTexture(text, { color, background }) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 96
  const pen = canvas.getContext('2d')
  pen.fillStyle = background
  pen.fillRect(0, 0, 96, 96)
  pen.fillStyle = color
  pen.font = "600 52px 'Geist Variable', sans-serif"
  pen.textAlign = 'center'
  pen.textBaseline = 'middle'
  pen.fillText(text, 48, 51)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  return texture
}
