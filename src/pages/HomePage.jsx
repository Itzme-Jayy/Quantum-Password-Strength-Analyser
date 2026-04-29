import { Link } from 'react-router-dom'

function HomePage() {
  return (
    <main>
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-5xl rounded-3xl border border-purple-200 bg-white p-8 shadow-sm md:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-500">Welcome</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-purple-800 md:text-6xl">
            Quantum Password Strength Analyzer
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-purple-900/80">
            See how Grover&apos;s Algorithm makes your password exponentially weaker against quantum computers.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/analyzer"
              className="rounded-full bg-purple-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-700"
            >
              Open Analyzer
            </Link>
            <Link
              to="/simulation"
              className="rounded-full border border-orange-300 bg-orange-100 px-6 py-3 text-sm font-semibold text-orange-700 transition hover:bg-orange-200"
            >
              View Grover Simulation
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-purple-200 bg-white p-6">
            <h2 className="text-2xl font-bold text-purple-800">How Classical Attacks Work</h2>
            <p className="mt-3 text-purple-900/85">
              A classical attacker tries passwords one by one. Worst case: <strong>N</strong> tries. Average case:{' '}
              <strong>N/2</strong>.
            </p>
            <p className="mt-4 rounded-lg bg-purple-50 p-3 font-mono text-sm text-purple-700">
              Keyspace = charset_size ^ password_length
            </p>
            <p className="mt-3 text-sm text-purple-900/70">Assumption: 1 trillion guesses per second.</p>
          </article>

          <article className="rounded-2xl border border-orange-200 bg-white p-6">
            <h2 className="text-2xl font-bold text-orange-700">How Grover&apos;s Changes It</h2>
            <p className="mt-3 text-purple-900/85">
              Grover&apos;s algorithm puts all options into superposition, uses an oracle to mark the right one, then
              amplifies it with diffusion. Repeat about sqrt(N) times.
            </p>
            <p className="mt-4 rounded-lg bg-orange-50 p-3 text-sm font-semibold text-orange-700">
              Grover&apos;s reduces search from N to sqrt(N) steps.
            </p>
          </article>
        </div>
      </section>
    </main>
  )
}

export default HomePage
