import { useEffect, useRef } from "react"

export default function BackgroundMusic({ src }) {
  const audioRef = useRef(null)

  useEffect(() => {
    const audio = audioRef.current
    audio.volume = 0.3 // volumen bajito
    audio.play().catch(() => {
      console.log("Autoplay bloqueado, espera interacción del usuario.")
    })
  }, [])

  return (
    <audio ref={audioRef} src={src} autoPlay loop />
  )
}
