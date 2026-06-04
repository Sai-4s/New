import { Activity, BarChart3, Cloud, ShieldCheck } from 'lucide-react'
import FeatureCard from './components/FeatureCard'
import LoginCard from './components/LoginCard'

const features = [
  { icon: ShieldCheck, title: 'Secure Access', description: 'Enterprise-grade protection for every user.' },
  { icon: BarChart3, title: 'Smart Analytics', description: 'Clear insights for confident decisions.' },
  { icon: Cloud, title: 'Cloud Platform', description: 'Reliable access, wherever work happens.' },
  { icon: Activity, title: 'Real-Time Operations', description: 'Keep every team and workflow in sync.' },
]

const modules = [
  { label: 'PMS', name: 'Property', position: 'left-[5%] top-[13%]' },
  { label: 'HRMS', name: 'People', position: 'right-[5%] top-[10%]' },
  { label: 'LMS', name: 'Learning', position: 'left-[2%] top-[48%]' },
  { label: 'CMS', name: 'Content', position: 'right-[2%] top-[42%]' },
  { label: 'IMS', name: 'Inventory', position: 'left-[8%] bottom-[14%]' },
  { label: 'VMS', name: 'Visitors', position: 'right-[5%] bottom-[17%]' },
  { label: 'GYM', name: 'Wellness', position: 'left-[43%] bottom-[5%]' },
]

function Logo() {
  return (
    <a href="#home" className="inline-flex w-fit items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white" aria-label="HEZEE ACCESS home">
      <span className="relative grid size-10 place-items-center overflow-hidden rounded-xl bg-white text-[#0A4DCC] shadow-lg shadow-blue-950/15">
        <span className="absolute -right-3 -top-4 size-8 rounded-full bg-[#15B8FF]/30" />
        <span className="text-lg font-black tracking-[-0.14em]">HZ</span>
      </span>
      <span><strong className="block text-[17px] font-extrabold leading-none tracking-[0.18em] text-white">HEZEE</strong><span className="mt-1 block text-[8px] font-bold tracking-[0.4em] text-white/65">ACCESS</span></span>
    </a>
  )
}

function ModuleBadge({ label, name, position }) {
  return <div className={`absolute ${position} hidden items-center gap-2 rounded-xl border border-white/25 bg-white/12 px-3 py-2 text-white shadow-lg shadow-blue-950/10 backdrop-blur-md xl:flex`}><span className="grid size-7 place-items-center rounded-lg bg-white text-[9px] font-extrabold text-blue-700">{label}</span><span className="text-[10px] font-medium text-white/70">{name}</span></div>
}

function BackgroundArtwork() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -left-28 -top-32 size-[460px] rounded-full bg-cyan-300/25 blur-3xl" />
      <div className="absolute bottom-[-20%] right-[-10%] size-[620px] rounded-full bg-blue-950/25 blur-3xl" />
      <svg className="absolute inset-0 h-full w-full opacity-70" viewBox="0 0 1440 1000" fill="none" preserveAspectRatio="xMidYMid slice">
        <path d="M-100 710C175 535 350 566 568 700C818 854 1003 852 1540 470" stroke="white" strokeOpacity=".18" strokeWidth="90" />
        <path d="M-130 642C137 480 375 470 616 640C846 802 1100 765 1530 405" stroke="white" strokeOpacity=".18" strokeWidth="2" />
        <path d="M-70 778C212 605 371 635 554 755C805 920 1080 881 1520 545" stroke="white" strokeOpacity=".23" strokeWidth="2" />
        <path d="M240 -80C404 120 529 151 778 100C1009 53 1240 94 1500 304" stroke="white" strokeOpacity=".11" strokeWidth="55" />
      </svg>
      <div className="absolute inset-0 opacity-[0.14] [background-image:radial-gradient(circle_at_center,white_1px,transparent_1px)] [background-size:28px_28px]" />
    </div>
  )
}

export default function LoginPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[linear-gradient(118deg,#15B8FF_0%,#087fe1_44%,#0A4DCC_100%)] font-sans">
      <BackgroundArtwork />
      {modules.map((module) => <ModuleBadge key={module.label} {...module} />)}
      <div className="relative z-10 mx-auto grid min-h-screen max-w-[1520px] grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(480px,0.82fr)]">
        <section className="flex flex-col px-6 pb-12 pt-7 sm:px-10 sm:pb-16 sm:pt-9 lg:min-h-screen lg:px-14 lg:pb-10 xl:px-20" aria-labelledby="hero-heading">
          <Logo />
          <div className="my-auto max-w-[670px] py-16 lg:py-10 xl:pl-4">
            <p className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white/65"><span className="h-px w-7 bg-white/50" /> Unified operations</p>
            <h1 id="hero-heading" className="text-[clamp(3rem,6vw,5.9rem)] font-semibold leading-[0.95] tracking-[-0.065em] text-white">One Platform.<br /><span className="text-white/74">Endless Possibilities.</span></h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/72 sm:text-lg">Manage properties, people, services and operations from one intelligent platform.</p>
            <div className="mt-11 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2">
              {features.map((feature) => <FeatureCard key={feature.title} {...feature} />)}
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-white/45"><span>Built for modern operations</span><span>© 2026 HEZEE Systems</span></div>
        </section>

        <section className="relative flex items-center justify-center border-t border-white/15 bg-[#f7faff]/94 px-5 py-12 backdrop-blur-xl sm:px-10 lg:min-h-screen lg:border-l lg:border-t-0 lg:bg-white/18 lg:py-10 xl:px-16" aria-label="Sign in">
          <div className="absolute inset-0 hidden bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.22),transparent_65%)] lg:block" />
          <LoginCard />
        </section>
      </div>
    </main>
  )
}
