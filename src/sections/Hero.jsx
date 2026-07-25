import { ArrowIcon, Container, Reveal } from '../components'
import { highlights } from '../data'

function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-28">
      <div className="hero-grid absolute inset-0 opacity-40" />
      <div className="hero-glow absolute -right-40 top-20 size-[34rem] rounded-full" />
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-cyan-300/30 to-transparent" />

      <Container className="relative z-10 py-20 lg:py-28">
        <div className="grid items-center gap-16 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <Reveal>
              <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-300 opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-300" />
                </span>
                Available for new opportunities
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-8 max-w-5xl text-balance text-5xl font-semibold leading-[0.98] tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
                I build software that works <span className="gradient-text">beautifully.</span>
              </h1>
            </Reveal>

            <Reveal delay={150}>
              <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-400 sm:text-xl">
                I&apos;m <strong className="font-medium text-slate-100">Zwivhuya Davhana</strong>, a
                Software Developer and Test Engineer focused on creating reliable digital
                experiences from first commit to final release.
              </p>
            </Reveal>

            <Reveal delay={220} className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a className="button-primary" href="#projects">
                Explore my work
                <ArrowIcon className="size-5" />
              </a>
              <a className="button-ghost" href="#about">More about me</a>
            </Reveal>
          </div>

          <Reveal delay={180} className="relative mx-auto w-full max-w-sm lg:ml-auto">
            <div className="portrait-shell">
              <div className="absolute inset-4 rounded-[1.75rem] border border-white/8" />
              <div className="absolute left-7 top-7 font-mono text-xs uppercase tracking-[0.25em] text-slate-500">Developer / QA</div>
              <div className="relative grid aspect-[4/5] place-items-center">
                <span className="select-none text-[7rem] font-semibold tracking-[-0.08em] text-white/90 sm:text-[9rem]">ZD</span>
              </div>
              <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between">
                <div>
                  <p className="text-sm font-medium text-white">Open to opportunities</p>
                  <p className="mt-1 text-xs text-slate-500">Developer + Test Engineer</p>
                </div>
                <span className="grid size-10 place-items-center rounded-full border border-cyan-200/20 bg-cyan-300/10 text-cyan-200">
                  <span className="size-2 rounded-full bg-cyan-200" />
                </span>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 -z-10 h-full w-full rounded-[2rem] border border-cyan-300/10" />
          </Reveal>
        </div>

        <Reveal delay={300} className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/8 sm:grid-cols-3">
          {highlights.map((item) => (
            <div key={item.label} className="bg-[#090d14] px-6 py-5">
              <p className="text-lg font-semibold text-white">{item.value}</p>
              <p className="mt-1 text-sm text-slate-500">{item.label}</p>
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  )
}

export default Hero
