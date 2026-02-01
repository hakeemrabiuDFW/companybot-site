'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function Home() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <main className="min-h-screen">
      {/* Sticky Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/80 backdrop-blur-nav shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">CB</span>
              </div>
              <span className="text-xl font-semibold text-slate-900">CompanyBot</span>
            </div>
            <a
              href="mailto:founding@companybot.ai"
              className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200 font-medium"
            >
              Get Started
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 tracking-tight mb-6">
              Your Unfair Advantage
              <br />
              <span className="text-blue-500">in the C-Suite</span>
            </h1>
            <p className="text-xl sm:text-2xl text-slate-600 mb-8 leading-relaxed">
              Enterprise AI that transforms how Fortune 500 leaders make decisions.
              From board prep to M&A analysis, we're the intelligence layer your competitors don't have.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:founding@companybot.ai"
                className="px-8 py-4 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200 font-semibold text-lg"
              >
                Join the Founding 20
              </a>
              <a
                href="#use-cases"
                className="px-8 py-4 bg-white hover:bg-slate-50 text-slate-900 border-2 border-slate-200 rounded-lg transition-colors duration-200 font-semibold text-lg"
              >
                See How It Works
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="text-4xl font-bold text-blue-400 mb-2">$47B</div>
              <div className="text-slate-300">Market for Enterprise AI</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="text-4xl font-bold text-blue-400 mb-2">73%</div>
              <div className="text-slate-300">C-Suite Using AI Tools</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="text-4xl font-bold text-blue-400 mb-2">20 Hours</div>
              <div className="text-slate-300">Saved Per Week (Avg)</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Differentiators */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Why CompanyBot?
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Built exclusively for C-suite executives who need more than generic AI tools
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Enterprise-Grade Security',
                description: 'SOC 2 Type II compliance, end-to-end encryption, and zero data retention. Your strategic data stays yours.',
                icon: '🔒',
              },
              {
                title: 'Context-Aware Intelligence',
                description: 'Learns your company's unique metrics, KPIs, and decision-making frameworks. Not just answers—informed recommendations.',
                icon: '🧠',
              },
              {
                title: 'Multi-Source Integration',
                description: 'Seamlessly connects to your ERP, CRM, BI tools, and data warehouses. One unified intelligence layer.',
                icon: '🔗',
              },
              {
                title: 'Real-Time Market Signals',
                description: 'Monitors competitors, industry trends, and regulatory changes 24/7. Never get caught off guard.',
                icon: '📡',
              },
              {
                title: 'Board-Ready Outputs',
                description: 'Generate executive summaries, presentation decks, and strategic memos in minutes, not days.',
                icon: '📊',
              },
              {
                title: 'Dedicated Success Team',
                description: 'White-glove onboarding, quarterly strategy reviews, and 24/7 priority support. We're your strategic partner.',
                icon: '🤝',
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 bg-slate-50 rounded-xl hover:shadow-lg transition-shadow duration-300 border border-slate-100"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section id="use-cases" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Built for Your Workflow
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Real scenarios, real impact. See how CompanyBot transforms critical business moments.
            </p>
          </motion.div>

          <div className="space-y-12">
            {[
              {
                title: 'Board Meeting Preparation',
                scenario: 'The Challenge',
                challenge: 'CEO needs to prepare for quarterly board meeting in 48 hours. Requires comprehensive financial analysis, competitive positioning, and strategic recommendations across 15+ data sources.',
                solution: 'The CompanyBot Solution',
                solutionText: 'AI agent synthesizes financial data, market intelligence, and competitive analysis. Generates executive summary, detailed appendix, and talking points. Identifies 3 key risks and mitigation strategies. Board deck ready in 4 hours instead of 2 days.',
                impact: 'Impact: 12 hours saved, deeper insights, more confident presentation',
              },
              {
                title: 'M&A Due Diligence',
                scenario: 'The Challenge',
                challenge: 'CFO evaluating $250M acquisition target. Needs to assess financial health, synergy potential, integration risks, and cultural fit—all under tight NDA constraints.',
                solution: 'The CompanyBot Solution',
                solutionText: 'Secure data room analysis with financial modeling, risk scoring, and scenario planning. Compares target metrics against 200+ similar deals. Generates integration roadmap and identifies potential deal-breakers. Flags 5 critical clauses in legal docs.',
                impact: 'Impact: $2M saved in consulting fees, 60% faster diligence cycle',
              },
              {
                title: 'Strategic Scenario Planning',
                scenario: 'The Challenge',
                challenge: 'COO needs to model 3 expansion scenarios (organic growth, acquisition, partnership) across 5-year horizon with sensitivity analysis for 12 variables.',
                solution: 'The CompanyBot Solution',
                solutionText: 'AI runs Monte Carlo simulations on all scenarios, stress-testing assumptions against historical data and market trends. Generates visual dashboards showing probability-weighted outcomes, break-even timelines, and risk-adjusted ROI for each path.',
                impact: 'Impact: 20x faster modeling, 3 scenarios → 12 refined options',
              },
              {
                title: 'Executive Dashboard Creation',
                scenario: 'The Challenge',
                challenge: 'CRO needs real-time visibility into sales pipeline, customer health scores, churn risk, and revenue forecasting. Current process involves 6 different tools and manual data reconciliation.',
                solution: 'The CompanyBot Solution',
                solutionText: 'Unified dashboard pulling from CRM, billing, support tickets, and product analytics. AI identifies at-risk accounts, flags anomalies, and predicts quarterly revenue within 2% accuracy. Updates every 15 minutes with actionable alerts.',
                impact: 'Impact: 95% forecast accuracy, 8 hours/week saved per executive',
              },
              {
                title: 'Stakeholder Communications',
                scenario: 'The Challenge',
                challenge: 'CEO needs to draft investor update after tough quarter. Must balance transparency, maintain confidence, and articulate turnaround strategy—all while managing 15 different stakeholder perspectives.',
                solution: 'The CompanyBot Solution',
                solutionText: 'AI analyzes previous communications, investor sentiment data, and competitive messaging. Drafts personalized updates for board, investors, and employees. Suggests tone adjustments and anticipates tough questions with prep responses.',
                impact: 'Impact: 6 hours saved, consistent messaging, 40% higher engagement',
              },
            ].map((useCase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-8 shadow-sm border border-slate-200 hover:shadow-md transition-shadow duration-300"
              >
                <h3 className="text-2xl font-bold text-slate-900 mb-6 pb-4 border-b border-slate-200">
                  {useCase.title}
                </h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-sm font-semibold text-red-600 uppercase tracking-wide mb-3">
                      {useCase.scenario}
                    </h4>
                    <p className="text-slate-700 leading-relaxed">{useCase.challenge}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-3">
                      {useCase.solution}
                    </h4>
                    <p className="text-slate-700 leading-relaxed mb-4">{useCase.solutionText}</p>
                    <div className="px-4 py-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                      <p className="text-sm font-semibold text-blue-900">{useCase.impact}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Investment Tiers
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Transparent pricing for serious enterprises. No hidden fees, no surprises.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Starter',
                price: '$2,800',
                period: '/month',
                description: 'Perfect for individual executives or small leadership teams',
                features: [
                  '1 C-suite user',
                  'Core AI modules',
                  '5 integrations',
                  'Standard support',
                  'Monthly strategy call',
                  'SOC 2 compliance',
                ],
                cta: 'Start Trial',
                highlighted: false,
              },
              {
                name: 'Professional',
                price: '$6,500',
                period: '/month',
                description: 'Most popular for mid-market and growing enterprises',
                features: [
                  'Up to 5 users',
                  'All AI modules',
                  'Unlimited integrations',
                  'Priority support (24/7)',
                  'Weekly strategy calls',
                  'Custom workflows',
                  'Advanced analytics',
                  'API access',
                ],
                cta: 'Get Started',
                highlighted: true,
              },
              {
                name: 'Enterprise',
                price: '$15,000',
                period: '/month',
                description: 'Full-scale deployment for Fortune 500 organizations',
                features: [
                  'Unlimited users',
                  'White-label option',
                  'Dedicated success manager',
                  'Custom AI training',
                  'On-premise deployment option',
                  'SLA guarantees',
                  'Quarterly business reviews',
                  'Early access to features',
                ],
                cta: 'Contact Sales',
                highlighted: false,
              },
            ].map((tier, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`rounded-xl p-8 ${
                  tier.highlighted
                    ? 'bg-blue-500 text-white shadow-2xl scale-105 border-2 border-blue-600'
                    : 'bg-white text-slate-900 shadow-sm border border-slate-200'
                }`}
              >
                <h3 className={`text-2xl font-bold mb-2 ${tier.highlighted ? 'text-white' : 'text-slate-900'}`}>
                  {tier.name}
                </h3>
                <div className="mb-4">
                  <span className={`text-4xl font-bold ${tier.highlighted ? 'text-white' : 'text-slate-900'}`}>
                    {tier.price}
                  </span>
                  <span className={tier.highlighted ? 'text-blue-100' : 'text-slate-500'}>
                    {tier.period}
                  </span>
                </div>
                <p className={`mb-6 ${tier.highlighted ? 'text-blue-50' : 'text-slate-600'}`}>
                  {tier.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <svg
                        className={`w-5 h-5 mr-3 mt-0.5 flex-shrink-0 ${
                          tier.highlighted ? 'text-blue-100' : 'text-blue-500'
                        }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className={tier.highlighted ? 'text-blue-50' : 'text-slate-700'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <a
                  href="mailto:founding@companybot.ai"
                  className={`block w-full py-3 px-6 rounded-lg text-center font-semibold transition-colors duration-200 ${
                    tier.highlighted
                      ? 'bg-white text-blue-500 hover:bg-blue-50'
                      : 'bg-blue-500 text-white hover:bg-blue-600'
                  }`}
                >
                  {tier.cta}
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founding 20 CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-500 to-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Join the Founding 20
            </h2>
            <p className="text-xl text-blue-50 mb-8 leading-relaxed">
              We're onboarding our first 20 enterprise customers with exclusive benefits:
              50% off first year, direct access to our founding team, and co-creation of features
              that matter to you.
            </p>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 mb-8 border border-white/20">
              <div className="grid md:grid-cols-3 gap-6 text-white">
                <div>
                  <div className="text-3xl font-bold mb-2">50% Off</div>
                  <div className="text-blue-100">First Year Pricing</div>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-2">Priority</div>
                  <div className="text-blue-100">Feature Requests</div>
                </div>
                <div>
                  <div className="text-3xl font-bold mb-2">Lifetime</div>
                  <div className="text-blue-100">Founding Member Status</div>
                </div>
              </div>
            </div>
            <a
              href="mailto:founding@companybot.ai"
              className="inline-block px-10 py-4 bg-white text-blue-600 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors duration-200 shadow-xl"
            >
              Apply for Founding Member Access
            </a>
            <p className="text-blue-100 mt-4 text-sm">
              Limited to 20 companies · 7 spots remaining
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-900 text-slate-400">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">CB</span>
              </div>
              <span className="text-xl font-semibold text-white">CompanyBot</span>
            </div>
            <div className="flex space-x-6">
              <a href="mailto:founding@companybot.ai" className="hover:text-white transition-colors">
                Contact
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Terms
              </a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-slate-800 text-center text-sm">
            <p>© 2024 CompanyBot. Built for the Fortune 500.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
