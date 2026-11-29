"use client"

import { useEffect, useMemo, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

type UserCursorProps = {
  color?: string
  size?: number
  pressScale?: number
}

/**
 * Replaces the native pointer with an arrow on a spring, stiff enough to
 * feel attached to the hand while still smoothing its path.
 *
 * Coarse pointers get nothing - a touch device has no cursor to replace.
 */
export function UserCursor({
  color = "var(--foreground)",
  size = 31,
  pressScale = 0.92,
}: UserCursorProps) {
  const [isCoarsePointer, setIsCoarsePointer] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isPressed, setIsPressed] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return
    const query = window.matchMedia("(pointer: coarse)")
    const sync = () => setIsCoarsePointer(!!query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  const arrowSpring = useMemo(
    () => ({ stiffness: 380, damping: 32, mass: 0.6 }),
    []
  )

  // Parked off-screen so nothing flashes at 0,0 before the first move.
  const pointerX = useMotionValue(-9999)
  const pointerY = useMotionValue(-9999)

  const arrowX = useSpring(pointerX, arrowSpring)
  const arrowY = useSpring(pointerY, arrowSpring)

  const scale = useMotionValue(1)
  const scaleSpring = useSpring(scale, {
    stiffness: 500,
    damping: 28,
    mass: 0.5,
  })

  useEffect(() => {
    scale.set(isPressed ? pressScale : 1)
  }, [isPressed, pressScale, scale])

  useEffect(() => {
    if (isCoarsePointer) return

    document.documentElement.classList.add("custom-cursor")

    const onMouseMove = (event: MouseEvent) => {
      pointerX.set(event.clientX)
      pointerY.set(event.clientY)
      setIsVisible(true)
    }

    const onMouseDown = () => setIsPressed(true)
    const onMouseUp = () => setIsPressed(false)
    const onEnter = () => setIsVisible(true)
    const onLeave = () => setIsVisible(false)

    window.addEventListener("mousemove", onMouseMove)
    window.addEventListener("mousedown", onMouseDown)
    window.addEventListener("mouseup", onMouseUp)
    document.addEventListener("mouseenter", onEnter)
    document.addEventListener("mouseleave", onLeave)

    return () => {
      document.documentElement.classList.remove("custom-cursor")
      window.removeEventListener("mousemove", onMouseMove)
      window.removeEventListener("mousedown", onMouseDown)
      window.removeEventListener("mouseup", onMouseUp)
      document.removeEventListener("mouseenter", onEnter)
      document.removeEventListener("mouseleave", onLeave)
      setIsPressed(false)
    }
  }, [isCoarsePointer, pointerX, pointerY])

  if (isCoarsePointer) return null

  return (
    <div
      aria-hidden
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 10000,
      }}
    >
      <motion.div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          x: arrowX,
          y: arrowY,
          scale: scaleSpring,
          width: size,
          height: size,
          opacity: isVisible ? 1 : 0,
          transformOrigin: "0% 0%",
          transition: "opacity 140ms ease",
          willChange: "transform, opacity",
          pointerEvents: "none",
        }}
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ display: "block", overflow: "visible" }}
        >
          <path
            d="M5 3 L23 14 L14 16 L11 24 Z"
            fill={color}
            stroke="rgba(0,0,0,0.18)"
            strokeWidth={0.6}
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>
    </div>
  )
}

export default UserCursor
