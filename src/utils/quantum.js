export const GUESSES_PER_SECOND = 1e12
const SYMBOL_COUNT = 32
const LOWERCASE_REGEX = /[a-z]/
const UPPERCASE_REGEX = /[A-Z]/
const DIGIT_REGEX = /[0-9]/
const SYMBOL_REGEX = /[^a-zA-Z0-9]/

export function detectCharset(password) {
  let charset = 0
  if (LOWERCASE_REGEX.test(password)) charset += 26
  if (UPPERCASE_REGEX.test(password)) charset += 26
  if (DIGIT_REGEX.test(password)) charset += 10
  if (SYMBOL_REGEX.test(password)) charset += SYMBOL_COUNT
  return charset
}

export function toScientific(value) {
  if (!Number.isFinite(value)) return 'Infinity'
  if (value === 0) return '0'
  return value.toExponential(3)
}

export function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return 'Infinite time'
  if (seconds < 0.001) return '< 1 ms'
  if (seconds < 1) return `${(seconds * 1000).toFixed(2)} ms`
  if (seconds < 60) return `${seconds.toFixed(2)} seconds`
  if (seconds < 3600) return `${(seconds / 60).toFixed(2)} minutes`
  if (seconds < 86400) return `${(seconds / 3600).toFixed(2)} hours`
  if (seconds < 31536000) return `${(seconds / 86400).toFixed(2)} days`
  if (seconds < 3.15e10) return `${(seconds / 31536000).toFixed(2)} years`
  if (seconds < 3.15e13) return `${(seconds / 3.15e10).toFixed(2)} thousand years`
  if (seconds < 3.15e16) return `${(seconds / 3.15e13).toFixed(2)} million years`
  return `${(seconds / 3.15e16).toFixed(2)} billion years`
}

export function getStrengthLabel(quantumSeconds) {
  if (quantumSeconds < 86400) return { label: 'Weak', tone: 'text-red-700 bg-red-100 border-red-200' }
  if (quantumSeconds < 31536000) return { label: 'Moderate', tone: 'text-orange-700 bg-orange-100 border-orange-200' }
  if (quantumSeconds < 3.15e13) return { label: 'Strong', tone: 'text-purple-700 bg-purple-100 border-purple-200' }
  return { label: 'Quantum-Safe', tone: 'text-green-700 bg-green-100 border-green-200' }
}

export function analyzePassword(password) {
  const length = password.length
  const charset = detectCharset(password)
  const keyspace = length > 0 && charset > 0 ? Math.pow(charset, length) : 0
  const classicalOps = keyspace / 2
  const quantumOps = Math.sqrt(keyspace) / 2
  const classicalSeconds = classicalOps / GUESSES_PER_SECOND
  const quantumSeconds = quantumOps / GUESSES_PER_SECOND
  const speedup = quantumOps > 0 ? classicalOps / quantumOps : 0

  return {
    length,
    charset,
    keyspace,
    classicalOps,
    quantumOps,
    classicalSeconds,
    quantumSeconds,
    speedup,
  }
}
