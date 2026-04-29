import { useMemo, useState } from 'react'
import { analyzePassword, formatTime, getStrengthLabel, toScientific } from '../utils/quantum'

function AnalyzerPage() {
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const analysis = useMemo(() => analyzePassword(password), [password])
  const strength = getStrengthLabel(analysis.quantumSeconds)

  const classicalLog = Math.log10(analysis.classicalOps + 1)
  const quantumLog = Math.log10(analysis.quantumOps + 1)
  const maxLog = Math.max(classicalLog, quantumLog, 1)
  const classicalBar = (classicalLog / maxLog) * 100
  const quantumBar = (quantumLog / maxLog) * 100

  return (
    <main className="px-6 py-10 md:py-16">
      <div className="mx-auto max-w-6xl rounded-3xl border border-purple-200 bg-white p-6 shadow-sm md:p-8">
        <h1 className="text-3xl font-bold text-purple-800 md:text-4xl">Password Analyzer</h1>
        <p className="mt-3 text-purple-900/80">
          Compare classical brute-force vs Grover&apos;s quantum search on your password.
        </p>

        <div className="mt-7">
          <label className="mb-2 block text-sm font-semibold text-purple-700" htmlFor="password">
            Enter password
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Type a password to analyze"
              className="w-full rounded-lg border border-purple-200 bg-white px-4 py-3 text-purple-900 outline-none ring-purple-500 transition focus:ring-2"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="rounded-lg border border-orange-300 bg-orange-100 px-5 py-3 text-sm font-semibold text-orange-700 transition hover:bg-orange-200"
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <StatCard label="Password length" value={`${analysis.length}`} />
          <StatCard label="Charset size" value={`${analysis.charset}`} />
          <StatCard label="Total keyspace" value={toScientific(analysis.keyspace)} />
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <ResultCard
            title="Classical Attack"
            subtitle="Average operations = keyspace / 2"
            time={formatTime(analysis.classicalSeconds)}
            ops={toScientific(analysis.classicalOps)}
            tone="border-orange-200 bg-orange-50 text-orange-700"
          />
          <ResultCard
            title="Grover's Attack"
            subtitle="Average operations = sqrt(keyspace) / 2"
            time={formatTime(analysis.quantumSeconds)}
            ops={toScientific(analysis.quantumOps)}
            tone="border-purple-200 bg-purple-50 text-purple-700"
          />
        </div>

        <div className="mt-8 rounded-xl border border-purple-200 bg-purple-50/40 p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm text-purple-800">
            <span>Operation comparison (log scale)</span>
            <span className="rounded-full border border-purple-300 bg-purple-100 px-3 py-1 font-semibold text-purple-700">
              Grover&apos;s is {analysis.speedup > 0 ? toScientific(analysis.speedup) : '0'}x faster
            </span>
          </div>
          <BarRow label="Classical" width={classicalBar} color="bg-orange-400" value={toScientific(analysis.classicalOps)} />
          <BarRow label="Grover" width={quantumBar} color="bg-purple-500" value={toScientific(analysis.quantumOps)} />
        </div>

        <div className="mt-6">
          <span className={`inline-flex rounded-full border px-4 py-2 text-sm font-semibold ${strength.tone}`}>
            Password strength: {strength.label}
          </span>
        </div>

        <p className="mt-8 text-sm text-purple-900/70">
          This is a simulation. Actual quantum computers capable of running Grover&apos;s at scale do not yet exist.
        </p>
      </div>
    </main>
  )
}

function StatCard({ label, value }) {
  return (
    <div className="rounded-lg border border-purple-200 bg-white p-4">
      <p className="text-xs uppercase tracking-wide text-purple-500">{label}</p>
      <p className="mt-2 text-lg font-bold text-purple-800">{value}</p>
    </div>
  )
}

function ResultCard({ title, subtitle, time, ops, tone }) {
  return (
    <div className={`rounded-xl border p-5 ${tone}`}>
      <p className="text-sm font-semibold">{title}</p>
      <p className="mt-1 text-xs opacity-80">{subtitle}</p>
      <p className="mt-4 text-2xl font-bold">{time}</p>
      <p className="mt-1 text-xs opacity-80">~ {ops} operations</p>
    </div>
  )
}

function BarRow({ label, width, color, value }) {
  return (
    <div className="mb-3 last:mb-0">
      <div className="mb-1 flex items-center justify-between text-xs text-purple-700">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div className="h-3 rounded-full bg-white">
        <div className={`h-full rounded-full ${color} transition-all duration-700`} style={{ width: `${width}%` }} />
      </div>
    </div>
  )
}

export default AnalyzerPage
