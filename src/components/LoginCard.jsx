import { useId, useState } from 'react'
import { ArrowRight, Building2, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'

function InputField({ id, label, type = 'text', autoComplete, icon: Icon, action }) {
  return (
    <div>
      <label className="mb-2 block text-[13px] font-semibold text-slate-700" htmlFor={id}>{label}</label>
      <div className="group relative">
        <Icon aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-600" size={17} strokeWidth={1.8} />
        <input
          id={id}
          type={type}
          autoComplete={autoComplete}
          className="h-12 w-full rounded-xl border border-slate-200 bg-white/80 pl-10 pr-11 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
          placeholder={label === 'Property Code' ? 'Enter your property code' : `Enter your ${label.toLowerCase()}`}
          required
        />
        {action}
      </div>
    </div>
  )
}

function MicrosoftMark() {
  return <span className="grid size-4 grid-cols-2 gap-[1px]" aria-hidden="true"><i className="bg-[#f25022]"/><i className="bg-[#7fba00]"/><i className="bg-[#00a4ef]"/><i className="bg-[#ffb900]"/></span>
}

function GoogleMark() {
  return <span className="text-base font-bold text-[#4285f4]" aria-hidden="true">G</span>
}

export default function LoginCard() {
  const emailId = useId()
  const passwordId = useId()
  const propertyId = useId()
  const rememberId = useId()
  const [showPassword, setShowPassword] = useState(false)

  const passwordAction = (
    <button type="button" onClick={() => setShowPassword((value) => !value)} className="absolute right-3.5 top-1/2 z-10 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500" aria-label={showPassword ? 'Hide password' : 'Show password'}>
      {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
    </button>
  )

  return (
    <section className="relative w-full max-w-[500px] rounded-[28px] border border-white/60 bg-white/94 p-6 shadow-[0_28px_80px_-20px_rgba(3,35,102,0.28)] backdrop-blur-2xl sm:p-9 lg:p-10" aria-labelledby="login-heading">
      <div className="mb-8">
        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.13em] text-blue-700">
          <span className="size-1.5 rounded-full bg-blue-600" /> Secure portal
        </span>
        <h2 id="login-heading" className="text-[30px] font-semibold tracking-[-0.04em] text-slate-950 sm:text-[34px]">Welcome back</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-500">Sign in to your HEZEE ACCESS workspace.</p>
      </div>

      <form className="space-y-5" onSubmit={(event) => event.preventDefault()}>
        <InputField id={emailId} label="Email Address" type="email" autoComplete="email" icon={Mail} />
        <InputField id={passwordId} label="Password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" icon={LockKeyhole} action={passwordAction} />
        <InputField id={propertyId} label="Property Code" autoComplete="organization" icon={Building2} />

        <div className="flex items-center justify-between gap-4 pt-0.5 text-[13px]">
          <label htmlFor={rememberId} className="flex cursor-pointer items-center gap-2.5 font-medium text-slate-600">
            <input id={rememberId} type="checkbox" className="size-4 rounded border-slate-300 text-blue-600 accent-blue-600 focus:ring-blue-500" />
            Remember me
          </label>
          <a href="#forgot-password" className="font-semibold text-blue-700 transition hover:text-blue-900 hover:underline focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">Forgot password?</a>
        </div>

        <button type="submit" className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0A4DCC] px-5 text-sm font-semibold text-white shadow-[0_12px_25px_-10px_rgba(10,77,204,0.65)] transition hover:bg-[#083fa7] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/30 active:translate-y-px">
          Sign In <ArrowRight aria-hidden="true" size={17} className="transition-transform group-hover:translate-x-0.5" />
        </button>
      </form>

      <div className="my-6 flex items-center gap-3" role="separator">
        <span className="h-px flex-1 bg-slate-200" /><span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Or continue with</span><span className="h-px flex-1 bg-slate-200" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button type="button" className="social-button"><MicrosoftMark />Microsoft</button>
        <button type="button" className="social-button"><GoogleMark />Google</button>
      </div>
      <button type="button" className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-[13px] font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/15">
        <LockKeyhole aria-hidden="true" size={15} /> Single Sign-On (SSO)
      </button>

      <p className="mt-7 text-center text-[11px] leading-relaxed text-slate-400">By continuing, you agree to our <a className="underline transition hover:text-slate-600" href="#terms">Terms</a> and <a className="underline transition hover:text-slate-600" href="#privacy">Privacy Policy</a>.</p>
    </section>
  )
}
