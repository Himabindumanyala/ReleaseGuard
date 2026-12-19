function App() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <svg
                className="h-8 w-8 text-blue-600 dark:text-blue-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
              <span className="ml-2 text-xl font-bold text-slate-900 dark:text-white">ReleaseGuard</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                Features
              </a>
              <a href="#about" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                About
              </a>
              <a href="#getting-started" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                Getting Started
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="flex-1 flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span className="ml-2">Phase 2 — Project Foundation</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 dark:text-white tracking-tight mb-6">
            Software Deployment
            <br />
            <span className="text-blue-600 dark:text-blue-400">Risk Analyzer</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed">
            ReleaseGuard will help teams spot missing safety measures before deploying.
            This preview introduces the planned workflow. Scoring is still in development.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="#getting-started"
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              Get Started
              <svg className="ml-2 -mr-1 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <a
              href="https://github.com/Himabindumanyala/ReleaseGuard"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 border border-slate-300 dark:border-slate-600 text-base font-medium rounded-lg text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition-colors"
            >
              View on GitHub
              <svg className="ml-2 -mr-1 h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0122 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Planned Features
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Built to help development teams make informed deployment decisions
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <FeatureCard key={feature.id} feature={feature} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-6">
                Planned Workflow
              </h2>
              <div className="space-y-6">
                {howItWorks.map((step) => (
                  <HowItWorksStep key={step.id} step={step} />
                ))}
              </div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-8 border border-slate-200 dark:border-slate-700">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Risk Scoring Rules</h3>
              <div className="space-y-3 text-sm">
                {riskRules.map((rule) => (
                  <RiskRule key={rule.id} rule={rule} />
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Classification</h4>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="bg-green-50 dark:bg-green-900/30 p-3 rounded-lg">
                    <div className="font-semibold text-green-800 dark:text-green-300">Low</div>
                    <div className="text-green-600 dark:text-green-400">0–29</div>
                  </div>
                  <div className="bg-yellow-50 dark:bg-yellow-900/30 p-3 rounded-lg">
                    <div className="font-semibold text-yellow-800 dark:text-yellow-300">Moderate</div>
                    <div className="text-yellow-600 dark:text-yellow-400">30–59</div>
                  </div>
                  <div className="bg-red-50 dark:bg-red-900/30 p-3 rounded-lg">
                    <div className="font-semibold text-red-800 dark:text-red-300">High</div>
                    <div className="text-red-600 dark:text-red-400">60–100</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Getting Started Section */}
      <section id="getting-started" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Getting Started
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Start local MongoDB and follow the README to configure server/.env.
              Run each block from the repository root in a separate PowerShell window.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {gettingStartedSteps.map((step) => (
              <GettingStartedStep key={step.id} step={step} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 dark:bg-slate-950 text-slate-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <svg className="h-6 w-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span className="text-xl font-bold text-white">ReleaseGuard</span>
          </div>
          <p className="mb-4">
            Software Deployment Risk Analyzer — Frigga Cloud Software Developer Intern Technical Assessment
          </p>
          <p className="text-sm">
            Built with React, Vite, Tailwind CSS, Node.js, Express, and MongoDB
          </p>
        </div>
      </footer>
    </div>
  );
}

// Feature Card Component
function FeatureCard({ feature }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300">
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 mb-4">
        {feature.icon}
      </div>
      <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">{feature.title}</h3>
      <p className="text-slate-600 dark:text-slate-300">{feature.description}</p>
    </div>
  );
}

// How It Works Step Component
function HowItWorksStep({ step }) {
  return (
    <div className="flex space-x-4">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
        {step.number}
      </div>
      <div>
        <h4 className="font-semibold text-slate-900 dark:text-white mb-1">{step.title}</h4>
        <p className="text-slate-600 dark:text-slate-300 text-sm">{step.description}</p>
      </div>
    </div>
  );
}

// Risk Rule Component
function RiskRule({ rule }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-slate-200 dark:border-slate-700 last:border-0">
      <div className="flex items-center space-x-3">
        <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${rule.impact > 0 ? 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300' : 'bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300'}`}>
          {rule.impact > 0 ? `+${rule.impact}` : rule.impact}
        </span>
        <span className="text-slate-700 dark:text-slate-300 text-sm">{rule.description}</span>
      </div>
    </div>
  );
}

// Getting Started Step Component
function GettingStartedStep({ step }) {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
      <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xl mb-4">
        {step.number}
      </div>
      <h4 className="font-semibold text-slate-900 dark:text-white mb-2">{step.title}</h4>
      <pre className="bg-slate-100 dark:bg-slate-900 rounded-lg p-4 text-sm text-slate-800 dark:text-slate-300 overflow-x-auto">
        <code>{step.command}</code>
      </pre>
    </div>
  );
}

// Data
const features = [
  {
    id: 1,
    title: 'Risk Scoring Engine',
    description: 'Deterministic 0–100 scoring based on six explicit boolean factors with no hidden assumptions.',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Explainable Results',
    description: 'Each risk factor shows its individual contribution with clear reasoning and actionable recommendations.',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Scenario Comparison',
    description: 'Compare multiple deployment configurations side-by-side to choose the safest approach.',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19h4M7 15h10M7 11h10M7 7h10M4 4h16v16H4z" />
      </svg>
    ),
  },
  {
    id: 4,
    title: 'Dashboard & Analytics',
    description: 'Track deployment risk trends over time with search, filtering, and sorting capabilities.',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    id: 5,
    title: 'MongoDB Persistence',
    description: 'All assessments stored securely with Mongoose models, enabling historical analysis and audit trails.',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
      </svg>
    ),
  },
  {
    id: 6,
    title: 'Modern Stack',
    description: 'Built with React, Vite, Tailwind CSS, Node.js, Express, and MongoDB — production-ready architecture.',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
];

const howItWorks = [
  {
    id: 1,
    number: 1,
    title: 'Record Deployment Details',
    description: 'Enter application name, version, environment, and answer six boolean safety questions.',
  },
  {
    id: 2,
    number: 2,
    title: 'Calculate Risk Score',
    description: 'The engine applies deterministic rules to produce a 0–100 score with full transparency.',
  },
  {
    id: 3,
    number: 3,
    title: 'Review Recommendations',
    description: 'Get actionable safety measures for each risk factor before deploying.',
  },
  {
    id: 4,
    number: 4,
    title: 'Compare & Decide',
    description: 'Compare scenarios side-by-side and track deployment history in the dashboard.',
  },
];

const riskRules = [
  { id: 1, impact: 30, description: 'Automated tests failed' },
  { id: 2, impact: 20, description: 'Database backup unavailable' },
  { id: 3, impact: 15, description: 'Database migration required' },
  { id: 4, impact: 20, description: 'Rollback plan unavailable' },
  { id: 5, impact: 10, description: 'Code review incomplete' },
  { id: 6, impact: 5, description: 'Deployment during peak hours' },
];

const gettingStartedSteps = [
  {
    id: 1,
    number: 1,
    title: 'Start Backend',
    command: 'cd server\nnpm.cmd install\nnpm.cmd run dev',
  },
  {
    id: 2,
    number: 2,
    title: 'Start Frontend',
    command: 'cd client\nnpm.cmd install\nnpm.cmd run dev',
  },
  {
    id: 3,
    number: 3,
    title: 'Run Tests',
    command: 'cd server\nnpm.cmd install\nnpm.cmd test',
  },
];

export default App;
