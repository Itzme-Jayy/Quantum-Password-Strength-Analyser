import { useMemo, useState } from 'react'
import { formatTime } from '../utils/quantum'

const STEPS = [
  {
    title: 'Step 1: Superposition',
    simple: 'Put all possible passwords into one quantum state so each starts equally likely.',
    description: 'Prepare a uniform state where every candidate has equal amplitude 1/sqrt(N).',
    detail: 'Instead of checking one-by-one, the quantum state represents all candidates at once.',
    mechanics:
      'State prep: |psi0> = (1/sqrt(N)) * sum|x>. Every candidate starts with equal amplitude and equal probability.',
    whyItMatters:
      'This is the source of quantum parallelism: you start with all options at once instead of one candidate at a time.',
  },
  {
    title: 'Step 2: Oracle Marking',
    simple: 'Mark the correct password invisibly by flipping its phase sign.',
    description: 'Apply an oracle that flips the phase of only the correct candidate.',
    detail: 'This does not reveal the answer yet; it only tags it by changing its sign.',
    mechanics:
      'Oracle Uf acts as Uf|x> = -|x> for target and Uf|x> = |x> otherwise. This is a phase kickback, not a direct readout.',
    whyItMatters:
      'The oracle creates a difference between target and non-target states, which diffusion can later turn into probability gain.',
  },
  {
    title: 'Step 3: Diffusion',
    simple: 'Boost the marked password and slightly reduce all others.',
    description: 'Reflect amplitudes around their mean to amplify the marked state.',
    detail: 'Marked state amplitude increases while unmarked states drop slightly.',
    mechanics:
      'Diffusion D = 2|s><s| - I. If mean amplitude is m, each amplitude transforms as ai -> 2m - ai (inversion about mean).',
    whyItMatters:
      'This converts the hidden phase mark into a visible probability advantage for the correct candidate.',
  },
  {
    title: 'Step 4: Measure / Repeat',
    simple: 'Repeat oracle+diffusion about sqrt(N) times, then measure once.',
    description: 'After about sqrt(N) rounds, measurement returns the target with high probability.',
    detail: 'Too few rounds under-amplify; too many rounds overshoot and reduce success.',
    mechanics:
      'Run approximately k ~ (pi/4)*sqrt(N) iterations of G = D*Uf, then measure once. The state collapses to one candidate.',
    whyItMatters:
      'Correct iteration count is critical: it is what gives Grover the quadratic speedup over classical brute force.',
  },
]

const GUESSES_PER_SECOND = 1e12

const EXAMPLE_SCENARIOS = [
  { label: '4 bits', states: 16, classicalAvg: 8, groverApprox: 2 },
  { label: '8 bits', states: 256, classicalAvg: 128, groverApprox: 8 },
  { label: '12 bits', states: 4096, classicalAvg: 2048, groverApprox: 32 },
  { label: '20 bits', states: 1048576, classicalAvg: 524288, groverApprox: 1024 },
]

function SimulationPage() {
  const [iteration, setIteration] = useState(1)
  const [activeStep, setActiveStep] = useState(0)
  const [selectedScenario, setSelectedScenario] = useState(EXAMPLE_SCENARIOS[2])

  const states = useMemo(() => {
    const boost = Math.min(0.25 + iteration * 0.08 + activeStep * 0.05, 0.92)
    const remainder = (1 - boost) / 3
    return [remainder, remainder, remainder, boost]
  }, [iteration, activeStep])

  const currentStep = STEPS[activeStep]
  const phaseFlip = activeStep >= 1 ? '-1 (marked)' : '+1'
  const suggestedRounds = Math.max(1, Math.round(Math.sqrt(selectedScenario.states)))
  const classicalOps = selectedScenario.classicalAvg
  const groverOps = selectedScenario.groverApprox
  const speedup = classicalOps / groverOps
  const classicalSeconds = classicalOps / GUESSES_PER_SECOND
  const groverSeconds = groverOps / GUESSES_PER_SECOND

  function nextCycle() {
    if (activeStep < 3) {
      setActiveStep((prev) => prev + 1)
      return
    }
    setActiveStep(0)
    setIteration((prev) => prev + 1)
  }

  function reset() {
    setIteration(1)
    setActiveStep(0)
  }

  return (
    <main className="px-6 py-10 md:py-16">
      <div className="mx-auto max-w-6xl rounded-3xl border border-orange-200 bg-white p-6 shadow-sm md:p-8">
        <h1 className="text-3xl font-bold text-purple-800 md:text-4xl">Grover&apos;s Algorithm Simulation</h1>
        <p className="mt-3 text-purple-900/80">
          This page simulates Grover&apos;s search in detail: what each quantum step does, how probabilities evolve, and
          why it beats classical search for large spaces.
        </p>

        <div className="mt-7 grid gap-6 lg:grid-cols-2">
          <section className="rounded-2xl border border-purple-200 bg-purple-50/50 p-5">
            <p className="text-sm font-semibold text-purple-700">Current cycle</p>
            <p className="mt-1 text-3xl font-bold text-purple-800">Iteration {iteration}</p>
            <p className="mt-1 text-xs text-purple-700/80">
              Active operation: <span className="font-semibold">{currentStep.title}</span>
            </p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {STEPS.map((step, idx) => (
                <div
                  key={step.title}
                  className={`rounded-lg border p-3 text-sm ${
                    idx === activeStep
                      ? 'border-orange-300 bg-orange-100 text-orange-700'
                      : 'border-purple-200 bg-white text-purple-700'
                  }`}
                >
                  <p className="font-semibold">{step.title}</p>
                  <p className="mt-1 text-xs opacity-80">{step.description}</p>
                  <p className="mt-2 text-xs opacity-70">{step.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-lg border border-purple-200 bg-white p-3 text-xs text-purple-800">
              <p>
                <span className="font-semibold">Oracle phase state:</span> {phaseFlip}
              </p>
              <p className="mt-1">
                <span className="font-semibold">Recommended rounds for this example:</span> ~sqrt(N) ={' '}
                {suggestedRounds}
              </p>
            </div>

            <div className="mt-4 rounded-lg border border-orange-200 bg-orange-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-orange-700">Exact step mechanics</p>
              <p className="mt-2 text-sm font-bold text-purple-800">{currentStep.title}</p>
              <p className="mt-1 text-xs text-purple-900/85">{currentStep.mechanics}</p>
              <div className="mt-3 grid gap-2 text-xs text-purple-800 sm:grid-cols-2">
                <div className="rounded-md border border-purple-200 bg-white p-2">
                  <p className="font-semibold">Input state</p>
                  <p className="mt-1">
                    {activeStep === 0
                      ? 'Start in |0...0> before Hadamards.'
                      : 'Use amplitudes from previous Grover iteration.'}
                  </p>
                </div>
                <div className="rounded-md border border-purple-200 bg-white p-2">
                  <p className="font-semibold">Output state</p>
                  <p className="mt-1">
                    {activeStep === 0
                      ? 'Uniform superposition over all candidates.'
                      : activeStep === 1
                        ? 'Target state phase flipped (sign inverted).'
                        : activeStep === 2
                          ? 'Target amplitude amplified after reflection.'
                          : 'Measured candidate; repeat if confidence is low.'}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={nextCycle}
                className="rounded-full bg-purple-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-purple-700"
              >
                Next Step
              </button>
              <button
                type="button"
                onClick={reset}
                className="rounded-full border border-orange-300 bg-orange-100 px-5 py-2 text-sm font-semibold text-orange-700 transition hover:bg-orange-200"
              >
                Reset
              </button>
            </div>
          </section>

          <section className="rounded-2xl border border-orange-200 bg-orange-50/50 p-5">
            <p className="text-sm font-semibold text-orange-700">State amplitudes (conceptual)</p>
            <div className="mt-4 space-y-3">
              {states.map((value, index) => (
                <div key={`state-${index}`}>
                  <div className="mb-1 flex items-center justify-between text-xs text-purple-800">
                    <span>{index === 3 ? 'Correct password state' : `State ${index + 1}`}</span>
                    <span>{(value * 100).toFixed(1)}%</span>
                  </div>
                  <div className="h-3 rounded-full bg-white">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${
                        index === 3 ? 'bg-purple-600' : 'bg-orange-400'
                      }`}
                      style={{ width: `${value * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 rounded-lg border border-purple-200 bg-white p-3 text-sm text-purple-800">
              As iterations increase, Grover&apos;s pushes probability into the correct state, so measurement is much
              more likely to return the right answer than random guessing.
            </p>
          </section>
        </div>

        <section className="mt-8 rounded-2xl border border-purple-200 bg-purple-50/40 p-5">
          <h2 className="text-xl font-bold text-purple-800">Grover Steps: Simple + Detailed Explanation</h2>
          <p className="mt-2 text-sm text-purple-900/80">
            Each step below includes a beginner-friendly explanation and a deeper technical explanation.
          </p>
          <div className="mt-4 space-y-3">
            {STEPS.map((step, idx) => (
              <article key={step.title} className="rounded-xl border border-purple-200 bg-white p-4">
                <p className="text-sm font-bold text-purple-700">
                  {idx + 1}. {step.title}
                </p>
                <p className="mt-2 text-sm text-purple-900">
                  <span className="font-semibold text-orange-700">Simple:</span> {step.simple}
                </p>
                <p className="mt-2 text-sm text-purple-900/90">
                  <span className="font-semibold text-purple-700">Detailed:</span> {step.description} {step.detail}
                </p>
                <p className="mt-2 rounded-md border border-orange-200 bg-orange-50 p-2 text-xs text-purple-900/90">
                  <span className="font-semibold text-orange-700">Math/Mechanics:</span> {step.mechanics}
                </p>
                <p className="mt-2 text-xs text-purple-800">
                  <span className="font-semibold">Why this step matters:</span> {step.whyItMatters}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-purple-200 bg-purple-50/40 p-5">
          <h2 className="text-xl font-bold text-purple-800">Worked Example: Classical vs Grover Search</h2>
          <p className="mt-2 text-sm text-purple-900/80">
            Choose a search-space size and compare expected work.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {EXAMPLE_SCENARIOS.map((scenario) => (
              <button
                key={scenario.label}
                type="button"
                onClick={() => setSelectedScenario(scenario)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  selectedScenario.label === scenario.label
                    ? 'border-purple-500 bg-purple-600 text-white'
                    : 'border-orange-300 bg-orange-100 text-orange-700 hover:bg-orange-200'
                }`}
              >
                {scenario.label}
              </button>
            ))}
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <MetricCard label="Total states (N)" value={selectedScenario.states.toLocaleString()} />
            <MetricCard label="Classical avg checks (N/2)" value={classicalOps.toLocaleString()} />
            <MetricCard label="Grover rounds (~sqrt(N))" value={groverOps.toLocaleString()} />
          </div>

          <div className="mt-4 rounded-lg border border-orange-200 bg-white p-4">
            <p className="text-sm text-purple-900">
              For this example, Grover is about <span className="font-bold text-purple-700">{speedup.toFixed(1)}x</span>{' '}
              fewer search operations than classical average-case search.
            </p>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-orange-200 bg-orange-50/50 p-5">
          <h2 className="text-xl font-bold text-orange-700">How Classical and Grover Differ</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-orange-200 bg-white p-4">
              <p className="text-sm font-bold text-orange-700">Classical Brute Force</p>
              <ul className="mt-2 space-y-2 text-sm text-purple-900/85">
                <li>Tries one password candidate at a time.</li>
                <li>No amplitude/phase mechanics, only sequential checks.</li>
                <li>Average work scales linearly with keyspace: N/2.</li>
                <li>Doubling keyspace doubles expected cracking effort.</li>
              </ul>
            </div>
            <div className="rounded-xl border border-purple-200 bg-white p-4">
              <p className="text-sm font-bold text-purple-700">Grover Quantum Search</p>
              <ul className="mt-2 space-y-2 text-sm text-purple-900/85">
                <li>Uses superposition to represent all candidates.</li>
                <li>Oracle marks target; diffusion amplifies marked amplitude.</li>
                <li>Work scales quadratically better: about sqrt(N) rounds.</li>
                <li>Doubling keyspace grows effort much slower than classical.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mt-8 rounded-2xl border border-purple-200 bg-purple-50/40 p-5">
          <h2 className="text-xl font-bold text-purple-800">How Crack Time Is Calculated</h2>
          <p className="mt-2 text-sm text-purple-900/80">
            We estimate average cracking work, then convert operations into time using guesses per second.
          </p>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-purple-200 bg-white p-4 text-sm text-purple-900/90">
              <p className="font-bold text-purple-700">1) Compute keyspace</p>
              <p className="mt-1 font-mono text-xs">N = charset_size ^ password_length</p>
              <p className="mt-3 font-bold text-purple-700">2) Expected operations</p>
              <p className="mt-1 font-mono text-xs">Classical = N / 2</p>
              <p className="mt-1 font-mono text-xs">Grover = sqrt(N) / 2</p>
              <p className="mt-3 font-bold text-purple-700">3) Convert to seconds</p>
              <p className="mt-1 font-mono text-xs">seconds = operations / guesses_per_second</p>
              <p className="mt-1 text-xs text-purple-900/70">
                Using guesses_per_second = 1e12 in this simulation.
              </p>
            </div>

            <div className="rounded-xl border border-orange-200 bg-white p-4 text-sm text-purple-900/90">
              <p className="font-bold text-orange-700">Live example (selected scenario)</p>
              <p className="mt-2 text-xs">
                Scenario: <span className="font-semibold">{selectedScenario.label}</span> with{' '}
                <span className="font-semibold">{selectedScenario.states.toLocaleString()}</span> states
              </p>
              <div className="mt-3 space-y-2 rounded-lg border border-purple-100 bg-purple-50/40 p-3 text-xs">
                <p>Classical ops: {classicalOps.toLocaleString()}</p>
                <p>Classical time: {formatTime(classicalSeconds)}</p>
                <p>Grover ops: {groverOps.toLocaleString()}</p>
                <p>Grover time: {formatTime(groverSeconds)}</p>
                <p className="pt-1 font-semibold text-purple-700">Speedup: {speedup.toFixed(1)}x</p>
              </div>
            </div>
          </div>
        </section>

        <p className="mt-8 text-sm text-purple-900/70">
          This is a simulation. Actual quantum computers capable of running Grover&apos;s at scale do not yet exist.
        </p>
      </div>
    </main>
  )
}

function MetricCard({ label, value }) {
  return (
    <div className="rounded-lg border border-purple-200 bg-white p-4">
      <p className="text-xs uppercase tracking-wide text-purple-500">{label}</p>
      <p className="mt-2 text-xl font-bold text-purple-800">{value}</p>
    </div>
  )
}

export default SimulationPage
