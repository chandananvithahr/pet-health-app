import Link from 'next/link'

const FREE_FEATURES = [
  '3 scans per month',
  'Full GPT-4o AI analysis',
  'Severity assessment (LOW / MEDIUM / HIGH / EMERGENCY)',
  'Plain English recommendations',
  'Works for dogs, cats & other pets',
]

const PRO_FEATURES = [
  'Unlimited scans',
  'Full GPT-4o AI analysis',
  'Severity assessment (LOW / MEDIUM / HIGH / EMERGENCY)',
  'Plain English recommendations',
  'Works for dogs, cats & other pets',
  'Scan history across devices',
  'Priority support',
]

const FAQ = [
  {
    q: 'Is PawScan a replacement for a vet?',
    a: 'No. PawScan provides AI-powered triage guidance to help you decide urgency — it is not a substitute for professional veterinary advice. Always consult a licensed vet for diagnosis and treatment.',
  },
  {
    q: 'How accurate is the AI?',
    a: 'PawScan uses GPT-4o, one of the most capable vision models available. It is trained to be conservative — when in doubt, it recommends seeing a vet rather than downplaying symptoms.',
  },
  {
    q: 'What does "3 scans/month" mean?',
    a: 'Each photo analysis counts as one scan. The free tier allows 3 analyses per calendar month. Scans reset on the 1st of each month.',
  },
  {
    q: 'Can I cancel Pro at any time?',
    a: 'Yes. Cancel any time from your account settings. You keep Pro access until the end of your billing period.',
  },
]

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-green-700 font-bold text-xl hover:text-green-800 transition-colors"
          >
            <span aria-hidden="true">🐾</span>
            PawScan
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/scan" className="text-sm text-gray-600 hover:text-gray-900 transition-colors hidden sm:block">
              Scan My Pet
            </Link>
            <Link
              href="/scan"
              className="bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
            >
              Try Free
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="bg-gradient-to-b from-green-50 to-white py-16 px-4 text-center">
          <div className="max-w-2xl mx-auto space-y-4">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900">
              Simple, honest pricing
            </h1>
            <p className="text-xl text-gray-600">
              $9.99/month is less than 3% of a single emergency vet visit.
            </p>
          </div>
        </section>

        {/* Pricing cards */}
        <section className="py-12 px-4">
          <div className="max-w-4xl mx-auto grid sm:grid-cols-2 gap-8">
            {/* Free plan */}
            <div className="rounded-2xl border-2 border-gray-200 bg-gray-50 p-8 flex flex-col space-y-6">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-gray-400 mb-2">
                  Free
                </p>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-extrabold text-gray-900">$0</span>
                </div>
                <p className="text-sm text-gray-500 mt-2">No credit card required</p>
              </div>

              <ul className="space-y-3 flex-1">
                {FREE_FEATURES.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <span className="text-green-500 font-bold mt-0.5 flex-shrink-0" aria-hidden="true">
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href="/scan"
                className="block text-center py-3.5 px-6 rounded-xl font-semibold text-sm bg-green-600 hover:bg-green-700 text-white transition-colors shadow-md"
              >
                Get Started Free
              </Link>
            </div>

            {/* Pro plan */}
            <div className="rounded-2xl bg-green-600 text-white p-8 flex flex-col space-y-6 shadow-xl ring-2 ring-green-400 ring-offset-2">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-semibold uppercase tracking-wide text-green-200">
                    Pro
                  </p>
                  <span className="text-xs font-bold bg-white text-green-700 px-2.5 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-extrabold">$9.99</span>
                  <span className="text-lg text-green-200">/month</span>
                </div>
                <p className="text-sm text-green-100 mt-2">Cancel any time</p>
              </div>

              <ul className="space-y-3 flex-1">
                {PRO_FEATURES.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm">
                    <span className="text-green-200 font-bold mt-0.5 flex-shrink-0" aria-hidden="true">
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href={process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK ?? '/scan'}
                className="block text-center py-3.5 px-6 rounded-xl font-semibold text-sm bg-white text-green-700 hover:bg-green-50 transition-colors shadow-md"
              >
                Start Pro — $9.99/mo
              </a>
            </div>
          </div>

          <p className="text-center text-sm text-gray-400 mt-6">
            Prices in USD. Billed monthly. No hidden fees.
          </p>
        </section>

        {/* Comparison table */}
        <section className="py-12 px-4 bg-gray-50">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
              Full Comparison
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-3 pr-4 font-semibold text-gray-600 w-1/2">Feature</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-600">Free</th>
                    <th className="text-center py-3 px-4 font-semibold text-green-700">Pro</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { feature: 'Scans per month', free: '3', pro: 'Unlimited' },
                    { feature: 'GPT-4o vision AI', free: true, pro: true },
                    { feature: 'Severity assessment', free: true, pro: true },
                    { feature: 'Plain English recommendations', free: true, pro: true },
                    { feature: 'Dog, cat & other pets', free: true, pro: true },
                    { feature: 'Scan history (cross-device)', free: false, pro: true },
                    { feature: 'Priority support', free: false, pro: true },
                  ].map(({ feature, free, pro }) => (
                    <tr key={feature} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 pr-4 text-gray-700">{feature}</td>
                      <td className="py-3 px-4 text-center">
                        {typeof free === 'boolean' ? (
                          free ? (
                            <span className="text-green-500 font-bold" aria-label="Included">✓</span>
                          ) : (
                            <span className="text-gray-300 font-bold" aria-label="Not included">—</span>
                          )
                        ) : (
                          <span className="font-medium text-gray-700">{free}</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-center">
                        {typeof pro === 'boolean' ? (
                          pro ? (
                            <span className="text-green-600 font-bold" aria-label="Included">✓</span>
                          ) : (
                            <span className="text-gray-300 font-bold" aria-label="Not included">—</span>
                          )
                        ) : (
                          <span className="font-semibold text-green-700">{pro}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 px-4">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {FAQ.map(({ q, a }) => (
                <div key={q} className="border-b border-gray-100 pb-6 last:border-0">
                  <h3 className="font-semibold text-gray-900 mb-2">{q}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 bg-gradient-to-b from-green-600 to-green-700">
          <div className="max-w-2xl mx-auto text-center space-y-5">
            <h2 className="text-3xl font-bold text-white">
              Start with 3 free scans today
            </h2>
            <p className="text-green-100">
              No credit card. No commitment. Just peace of mind for your pet.
            </p>
            <Link
              href="/scan"
              className="inline-flex items-center gap-2 bg-white hover:bg-green-50 text-green-700 font-bold text-lg px-8 py-4 rounded-xl shadow-lg transition-colors"
            >
              <span aria-hidden="true">📷</span>
              Check My Pet — Free
            </Link>
            <p className="text-sm text-green-200">
              For informational purposes only. Not a substitute for professional veterinary advice.
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-gray-400 py-8 px-4 text-center text-xs space-y-2">
        <p>
          PawScan is for informational purposes only. It is not a substitute for professional
          veterinary advice, diagnosis, or treatment.
        </p>
        <p>© {new Date().getFullYear()} PawScan. All rights reserved.</p>
        <div className="flex justify-center gap-6 mt-3">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <Link href="/scan" className="hover:text-white transition-colors">Scan</Link>
          <Link href="/results" className="hover:text-white transition-colors">History</Link>
        </div>
      </footer>
    </div>
  )
}
