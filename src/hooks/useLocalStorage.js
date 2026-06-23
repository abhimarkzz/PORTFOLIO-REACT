import { useState, useEffect } from 'react'

/**
 * useLocalStorage - custom hook
 * Syncs a piece of React state with localStorage so it survives reloads.
 * Demonstrates: custom hooks, useState, useEffect, browser storage.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored !== null ? JSON.parse(stored) : initialValue
    } catch {
      return initialValue
    }
  })

  // Persist to localStorage whenever the value changes
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // ignore write errors (e.g. storage disabled)
    }
  }, [key, value])

  return [value, setValue]
}
