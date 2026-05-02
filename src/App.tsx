import React, { useState } from 'react';
import { 
  Calendar, 
  MapPin, 
  UserCheck, 
  BookOpen, 
  CheckCircle2, 
  ChevronRight,
  ChevronDown,
  Info,
  ExternalLink,
  ArrowRight,
  FileText
} from 'lucide-react';

// --- Types ---
type StepStatus = 'pending' | 'active' | 'completed';

interface TimelineStep {
  id: string;
  title: string;
  icon: React.ReactNode;
  date: string;
  description: string;
  checklist: string[];
}

// --- Mock Data ---
const TIMELINE_STEPS: TimelineStep[] = [
  {
    id: 'registration',
    title: 'Voter Registration',
    icon: <UserCheck className="w-6 h-6" />,
    date: '30 Days Before Election',
    description: 'Ensure you are registered to vote at your current address.',
    checklist: [
      'Check your current registration status online.',
      'If not registered, complete the online or paper form.',
      'Verify your current address is correct.'
    ]
  },
  {
    id: 'research',
    title: 'Ballot Research',
    icon: <BookOpen className="w-6 h-6" />,
    date: '1-3 Weeks Before Election',
    description: 'Learn about the candidates and referendums on your ballot.',
    checklist: [
      'Find a sample ballot for your district.',
      'Research candidates\' platforms and voting records.',
      'Read arguments for and against ballot referendums.'
    ]
  },
  {
    id: 'primary',
    title: 'Primary Election',
    icon: <FileText className="w-6 h-6" />,
    date: 'Spring/Summer',
    description: 'Vote to choose which candidates will run in the general election.',
    checklist: [
      'Check if your state has open or closed primaries.',
      'Confirm your polling location for the primary.',
      'Bring required ID (if applicable in your state).'
    ]
  },
  {
    id: 'general',
    title: 'General Election',
    icon: <CheckCircle2 className="w-6 h-6" />,
    date: 'First Tuesday in November',
    description: 'Cast your final vote for all offices and referendums.',
    checklist: [
      'Double-check your polling place (they sometimes change!).',
      'Plan what time you will vote (morning, lunch, or evening).',
      'Bring your ID and your notes/sample ballot.'
    ]
  }
];

// --- Components ---

const Timeline = () => {
  const [expandedId, setExpandedId] = useState<string | null>('registration');

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-xl shadow-blue-900/5 border border-slate-100">
      <h2 className="text-2xl font-bold text-slate-800 mb-8 flex items-center gap-3">
        <Calendar className="w-7 h-7 text-primary-600" />
        Election Roadmap
      </h2>
      
      <div className="space-y-4 relative">
        {/* Vertical Line */}
        <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-slate-200 hidden sm:block"></div>

        {TIMELINE_STEPS.map((step, index) => {
          const isExpanded = expandedId === step.id;
          return (
            <div key={step.id} className="relative z-10 flex flex-col sm:flex-row gap-4 sm:gap-6 group">
              {/* Icon Container */}
              <div className="flex-shrink-0 flex items-center justify-center w-16 h-16 rounded-full bg-white border-4 border-slate-50 shadow-sm text-primary-600 z-10 group-hover:border-primary-100 transition-colors duration-300">
                {step.icon}
              </div>

              {/* Content Card */}
              <div 
                className={`flex-grow bg-slate-50 rounded-xl border transition-all duration-300 cursor-pointer overflow-hidden ${
                  isExpanded ? 'border-primary-300 shadow-md' : 'border-slate-200 hover:border-primary-200 hover:shadow-sm'
                }`}
                onClick={() => setExpandedId(isExpanded ? null : step.id)}
              >
                <div className="p-5 flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-bold text-slate-800">{step.title}</h3>
                    <p className="text-sm font-medium text-primary-600 mt-1">{step.date}</p>
                  </div>
                  <div className="text-slate-400 group-hover:text-primary-500 transition-colors">
                    {isExpanded ? <ChevronDown className="w-6 h-6" /> : <ChevronRight className="w-6 h-6" />}
                  </div>
                </div>

                {isExpanded && (
                  <div className="px-5 pb-5 pt-2 border-t border-slate-100 bg-white">
                    <p className="text-slate-600 mb-4">{step.description}</p>
                    <div className="space-y-3">
                      <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">What to do:</h4>
                      <ul className="space-y-2">
                        {step.checklist.map((item, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const WizardGuide = () => {
  const [step, setStep] = useState(1);

  const nextStep = () => setStep(s => Math.min(s + 1, 4));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));
  const reset = () => setStep(1);

  return (
    <div className="w-full max-w-4xl mx-auto p-6 lg:p-10 bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl shadow-2xl text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-white opacity-5 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-white opacity-10 blur-3xl"></div>

      <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center md:items-start">
        <div className="flex-1 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-sm font-medium backdrop-blur-sm">
            <Info className="w-4 h-4" />
            Step-by-Step Guide
          </div>
          
          <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">
            Ready to vote? Let's check your status.
          </h2>

          <div className="bg-white rounded-2xl p-6 md:p-8 text-slate-800 shadow-lg">
            {/* Step 1: Registration */}
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="flex items-center gap-4 text-primary-600 mb-2">
                  <UserCheck className="w-8 h-8" />
                  <h3 className="text-2xl font-bold text-slate-800">Are you registered?</h3>
                </div>
                <p className="text-slate-600">You must be registered to vote at your current address. If you've recently moved, you may need to update your registration.</p>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button onClick={nextStep} className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2">
                    Yes, I'm registered <ArrowRight className="w-5 h-5" />
                  </button>
                  <a href="https://vote.gov" target="_blank" rel="noopener noreferrer" className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold py-3 px-6 rounded-xl transition-all flex items-center justify-center gap-2 border border-slate-200">
                    No, help me register <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>
            )}

            {/* Step 2: Polling Place */}
            {step === 2 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="flex items-center gap-4 text-primary-600 mb-2">
                  <MapPin className="w-8 h-8" />
                  <h3 className="text-2xl font-bold text-slate-800">Know where to vote?</h3>
                </div>
                <p className="text-slate-600">Your polling place is assigned based on your address. It can sometimes change between elections.</p>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button onClick={nextStep} className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2">
                    Yes, I know where it is <ArrowRight className="w-5 h-5" />
                  </button>
                  <a href="https://www.vote.org/polling-place-locator/" target="_blank" rel="noopener noreferrer" className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold py-3 px-6 rounded-xl transition-all flex items-center justify-center gap-2 border border-slate-200">
                    Find my polling place <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>
            )}

            {/* Step 3: What to bring */}
            {step === 3 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="flex items-center gap-4 text-primary-600 mb-2">
                  <FileText className="w-8 h-8" />
                  <h3 className="text-2xl font-bold text-slate-800">Got your ID ready?</h3>
                </div>
                <p className="text-slate-600">Voter ID laws vary by state. Some require a photo ID, while others accept a utility bill or no ID at all if you are already verified.</p>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button onClick={nextStep} className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2">
                    I have what I need <ArrowRight className="w-5 h-5" />
                  </button>
                  <a href="https://www.voteriders.org/" target="_blank" rel="noopener noreferrer" className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold py-3 px-6 rounded-xl transition-all flex items-center justify-center gap-2 border border-slate-200">
                    Check my state's rules <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>
            )}

            {/* Step 4: Completion */}
            {step === 4 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500 text-center py-6">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-bold text-slate-800">You're all set!</h3>
                <p className="text-slate-600 max-w-md mx-auto">You've confirmed your registration, location, and ID requirements. Thank you for participating in democracy!</p>
                <div className="pt-6">
                  <button onClick={reset} className="text-primary-600 hover:text-primary-800 font-semibold transition-colors underline underline-offset-4">
                    Start Over
                  </button>
                </div>
              </div>
            )}

            {/* Progress Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {[1, 2, 3, 4].map((i) => (
                <div 
                  key={i} 
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    step === i ? 'w-8 bg-primary-600' : 'w-2.5 bg-slate-200 cursor-pointer hover:bg-slate-300'
                  }`}
                  onClick={() => setStep(i)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right side graphic/info (visible on lg screens) */}
        <div className="hidden md:flex flex-col gap-6 w-1/3 mt-12">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">
            <h4 className="font-bold text-xl mb-3">Why your vote matters</h4>
            <p className="text-primary-100 text-sm leading-relaxed">Local elections often impact your daily life more than national ones. From school boards to city councils, your voice shapes your community directly.</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">
            <h4 className="font-bold text-xl mb-3">Need help?</h4>
            <p className="text-primary-100 text-sm leading-relaxed">Call the Election Protection Hotline at <br/><strong className="text-white text-lg mt-2 inline-block">866-OUR-VOTE</strong></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-primary-200 selection:text-primary-900 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white shadow-sm">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-800">
              The Voter Journey
            </h1>
          </div>
          <nav className="hidden sm:flex gap-6 text-sm font-medium text-slate-600">
            <a href="#guide" className="hover:text-primary-600 transition-colors">Start Guide</a>
            <a href="#roadmap" className="hover:text-primary-600 transition-colors">Election Roadmap</a>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 mt-12 space-y-24">
        
        {/* Hero Section */}
        <section className="text-center max-w-3xl mx-auto space-y-6 pt-8">
          <h2 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Democracy, simplified.
          </h2>
          <p className="text-xl text-slate-600 leading-relaxed">
            Your comprehensive guide to navigating the election process, from registering to vote to casting your ballot with confidence.
          </p>
        </section>

        {/* Wizard Guide Section */}
        <section id="guide" className="scroll-mt-24">
          <WizardGuide />
        </section>

        {/* Timeline Section */}
        <section id="roadmap" className="scroll-mt-24">
          <div className="text-center mb-10 space-y-4">
            <h2 className="text-3xl font-bold text-slate-900">What to expect</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Understanding the timeline of an election season helps you stay prepared and ensures you never miss a deadline.</p>
          </div>
          <Timeline />
        </section>

      </main>

      {/* Footer */}
      <footer className="mt-24 bg-white border-t border-slate-200 py-10">
        <div className="max-w-6xl mx-auto px-6 text-center text-slate-500 text-sm">
          <p>Created for educational purposes. Stay informed, stay engaged.</p>
        </div>
      </footer>
    </div>
  );
}
