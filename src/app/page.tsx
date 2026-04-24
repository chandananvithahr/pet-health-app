import Link from 'next/link'

const TESTIMONIALS = [
  {
    name: 'Sarah M.',
    pet: 'Golden Retriever owner',
    avatar: '🐕',
    text: "My dog Max had a weird rash on his belly. PetCheck told me it was likely a mild contact dermatitis and to monitor it. Saved me a $400 emergency vet visit — it cleared up on its own in a week!",
    rating: 5,
  },
  {
    name: 'James T.',
    pet: 'Cat owner, 3 cats',
    avatar: '🐈',
    text: "One of my cats had eye discharge I was worried about. The AI identified it as conjunctivitis and said HIGH severity — I got an appointment the next day. Exactly the right call.",
    rating: 5,
  },
  {
    name: 'Priya K.',
    pet: 'Labrador owner',
    avatar: '🦮',
    text: "Honest, fast, and incredibly helpful. It flagged my dog's hotspot correctly and told me exactly what to do before the vet visit. Worth every penny for Pro.",
    rating: 5,
  },
  {
    name: 'Carlos R.',
    pet: 'Two cats, one dog',
    avatar: '🐾',
    text: "I use this at least once a month. As a multi-pet owner, it's become part of my routine. The AI is cautious in the right ways — it doesn't downplay serious symptoms.",
    rating: 5,
  },
]

const STEPS = [
  {
    step: '01',
    icon: '📷',
    title: 'Take a Photo',
    description: 'Snap a clear photo of your pet\'s skin condition, wound, eye, ear, or any concern area.',
  },
  {
    step: '02',
    icon: '🤖',
    title: 'AI Analyzes',
    description: 'GPT-4o vision model examines the image, cross-referencing 50+ known pet conditions.',
  },
  {
    step: '03',
    icon: '✅',
    title: 'Get Your Answer',
    description: 'Receive a clear recommendation: monitor at home, book a vet, or go now.',
  },
]

const PRICING_PLANS = [
  {
    name: 'Free',
    price: '$0',
    period: '',
    description: 'Perfect for occasional checks',
    features: [
      '3 scans per month',
      'Full AI analysis',
      'Severity assessment',
      'Plain English recommendations',
    ],
    cta: 'Get Started Free',
    href: '/scan',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$9.99',
    period: '/month',
    description: 'For dedicated pet parents',
    features: [
      'Unlimited scans',
      'Full AI analysis',
      'Severity assessment',
      'Plain English recommendations',
      'Scan history',
      'Priority support',
    ],
    cta: 'Start Pro — $9.99/mo',
    href: '/scan',
    highlight: true,
  },
]

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-amber-400 text-sm" aria-hidden="true">★</span>
      ))}
    </div>
  )
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white border-b border-gray-100">
        <nav className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-green-700 font-bold text-xl">
            <span aria-hidden="true">🐾</span>
            PetCheck AI
          </div>
          <div className="flex items-center gap-6">
            <a href="#how-it-works" className="text-sm text-gray-600 hover:text-gray-900 transition-colors hidden sm:block">
              How it Works
            </a>
            <a href="#pricing" className="text-sm text-gray-600 hover:text-gray-900 transition-colors hidden sm:block">
              Pricing
            </a>
            <Link
              href="/scan"
              className="bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
            >
              Check My Pet
            </Link>
          </div>
        </nav>
      </header>

      <section className="bg-gradient-to-b from-green-50 to-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-sm font-medium px-4 py-2 rounded-full">
            <span aria-hidden="true">⚡</span>
            Powered by GPT-4o Vision — Results in 30 seconds
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
            Is your pet&apos;s skin condition{' '}
            <span className="text-green-600">serious?</span>
            <br />
            Find out in 30 seconds.
          </h1>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Upload a photo of your pet&apos;s rash, wound, or skin concern.
            Our AI vet assistant tells you whether to monitor at home or rush to the vet —
            saving you a $300–500 emergency visit.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/scan"
              className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <span aria-hidden="true">📷</span>
              Analyze My Pet&apos;s Photo
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-700 font-semibold text-lg px-8 py-4 rounded-xl border-2 border-gray-200 transition-colors"
            >
              See How It Works
            </a>
          </div>

          <p className="text-sm text-gray-500">
            Free — 3 scans/month. No credit card required.
          </p>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500 pt-4">
            <span className="flex items-center gap-1.5">
              <span className="text-green-500 font-bold">✓</span>
              Works for dogs & cats
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-green-500 font-bold">✓</span>
              GPT-4o vision AI
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-green-500 font-bold">✓</span>
              Vet-reviewed guidance
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-green-500 font-bold">✓</span>
              Results in seconds
            </span>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-xl mx-auto">
              Three simple steps between you and peace of mind for your pet.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-8">
            {STEPS.map((step) => (
              <div key={step.step} className="text-center space-y-4">
                <div className="relative">
                  <div className="w-20 h-20 bg-green-100 rounded-2xl flex items-center justify-center mx-auto">
                    <span className="text-4xl" aria-hidden="true">{step.icon}</span>
                  </div>
                  <span className="absolute -top-2 -right-2 sm:right-auto sm:-left-2 w-7 h-7 bg-green-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {step.step}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/scan"
              className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-md"
            >
              Try It Now — It&apos;s Free
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-green-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Pet Parents Love PetCheck
            </h2>
            <p className="text-lg text-gray-600">
              Join thousands of pet owners who trust our AI for peace of mind.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TESTIMONIALS.map((testimonial) => (
              <div
                key={testimonial.name}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl" aria-hidden="true">{testimonial.avatar}</span>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{testimonial.name}</p>
                    <p className="text-xs text-gray-500">{testimonial.pet}</p>
                  </div>
                </div>
                <StarRating count={testimonial.rating} />
                <p className="text-sm text-gray-700 leading-relaxed">&ldquo;{testimonial.text}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Simple, Honest Pricing
            </h2>
            <p className="text-lg text-gray-600">
              $9.99/month is 3% of one emergency vet visit.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 space-y-6 ${
                  plan.highlight
                    ? 'bg-green-600 text-white shadow-xl ring-2 ring-green-400 ring-offset-2'
                    : 'bg-gray-50 border-2 border-gray-200'
                }`}
              >
                <div>
                  <p className={`text-sm font-semibold uppercase tracking-wide mb-2 ${plan.highlight ? 'text-green-200' : 'text-gray-500'}`}>
                    {plan.name}
                  </p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold">{plan.price}</span>
                    <span className={`text-lg ${plan.highlight ? 'text-green-200' : 'text-gray-500'}`}>{plan.period}</span>
                  </div>
                  <p className={`text-sm mt-2 ${plan.highlight ? 'text-green-100' : 'text-gray-600'}`}>
                    {plan.description}
                  </p>
                </div>

                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2.5 text-sm">
                      <span className={`font-bold ${plan.highlight ? 'text-green-200' : 'text-green-500'}`} aria-hidden="true">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href={plan.href}
                  className={`block text-center py-3.5 px-6 rounded-xl font-semibold text-sm transition-colors ${
                    plan.highlight
                      ? 'bg-white text-green-600 hover:bg-green-50'
                      : 'bg-green-600 text-white hover:bg-green-700'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-b from-green-600 to-green-700">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Your pet can&apos;t tell you what&apos;s wrong.
            <br />
            <span className="text-green-200">We can help.</span>
          </h2>
          <p className="text-lg text-green-100">
            Get a triage answer in 30 seconds. Free to start, no credit card needed.
          </p>
          <Link
            href="/scan"
            className="inline-flex items-center gap-2 bg-white hover:bg-green-50 text-green-700 font-bold text-lg px-8 py-4 rounded-xl shadow-lg transition-colors"
          >
            <span aria-hidden="true">📷</span>
            Check My Pet Now — Free
          </Link>
          <p className="text-sm text-green-200">
            For informational purposes only — always consult a vet for serious concerns.
          </p>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-white font-bold">
              <span aria-hidden="true">🐾</span>
              PetCheck AI
            </div>
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="mailto:support@petcheckapp.com" className="hover:text-white transition-colors">Support</a>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-gray-800 text-center text-xs">
            <p>
              PetCheck AI is for informational purposes only. It is not a substitute for professional veterinary advice,
              diagnosis, or treatment. Always seek the guidance of a qualified veterinarian.
            </p>
            <p className="mt-2">© {new Date().getFullYear()} PetCheck AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
