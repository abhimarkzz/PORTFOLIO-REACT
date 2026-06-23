import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

/**
 * AnimatedCounter - counts up from 0 to `value` over `duration` ms.
 * Demonstrates useEffect driving a side-effecting interval based on props.
 */
export default function AnimatedCounter({ value, duration = 1200 }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const stepTime = Math.max(Math.floor(duration / value), 15)
    const timer = setInterval(() => {
      start += 1
      setCount(start)
      if (start >= value) clearInterval(timer)
    }, stepTime)

    return () => clearInterval(timer)
  }, [value, duration])

  return (
    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl font-bold">
      {count}
    </motion.span>
  )
}
