import React from 'react'
import { useNavigate } from 'react-router-dom'
import hero from '../assets/hero.jpg'
import about from '../assets/about.jpg'

const AboutUs = () => {
  const navigate = useNavigate()

  const highlights = [
    { label: 'Projects Supported', value: '120+' },
    { label: 'Client Satisfaction', value: '98%' },
    { label: 'Years of Team Experience', value: '6+' },
    { label: 'Industries Served', value: '10+' },
  ]

  const values = [
    {
      title: 'Clarity First',
      text: 'We simplify digital decisions so clients always understand what is being built and why it matters.',
    },
    {
      title: 'Execution You Can Trust',
      text: 'From design to delivery, we focus on consistent quality, clean communication, and real outcomes.',
    },
    {
      title: 'Creativity With Purpose',
      text: 'Every visual and technical decision supports your business goals, not just surface-level aesthetics.',
    },
  ]

  const process = [
    {
      title: 'Discover',
      text: 'We listen closely to your goals, audience, and current challenges before proposing solutions.',
    },
    {
      title: 'Design & Build',
      text: 'Our team creates and develops practical, modern digital assets tailored to your brand direction.',
    },
    {
      title: 'Launch & Improve',
      text: 'After delivery, we help optimize and support your growth with ongoing guidance and updates.',
    },
  ]

  return (
    <div className="bg-white text-[#07111B]">
      <section className="relative min-h-[92vh] overflow-hidden">
        <img
          src={hero}
          alt="SLY-TECHNOLOGY creative team"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-[#07111B]/75" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.16),transparent_24%),radial-gradient(circle_at_bottom_left,rgba(251,191,36,0.14),transparent_28%)]" />

        <div className="relative mx-auto flex min-h-[92vh] max-w-7xl items-center px-4 py-20 md:px-6 lg:px-8">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-300">
              About SLY-TECHNOLOGY
            </p>

            <h1 className="mt-5 text-4xl font-black leading-tight text-white md:text-6xl lg:text-7xl">
              We build smart digital solutions with clarity, confidence, and purpose.
            </h1>

            <p className="mt-6 max-w-3xl text-base leading-8 text-white/80 md:text-lg">
              SLY-TECHNOLOGY helps businesses, institutions, and individuals
              grow through practical branding, web design, digital support, and
              creative technical solutions built for real-world impact.
            </p>

            <p className="mt-6 text-lg font-semibold italic text-amber-400 md:text-xl">
              Linking Ideas to Digital Success.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-[#07111B] transition duration-300 hover:bg-sky-400 hover:text-white"
              >
                Work With Us
              </button>
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:border-sky-400 hover:text-sky-300"
              >
                View Services
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 -mt-16">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="grid gap-4 rounded-4xl border border-white/40 bg-blue-950 p-6 shadow-[0_20px_60px_rgba(2,6,23,0.12)] sm:grid-cols-2 lg:grid-cols-4 lg:p-8">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl bg-slate-50 px-4 py-5 text-center"
              >
                <p className="text-3xl font-black text-amber-500">{item.value}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.16em] text-slate-500">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 md:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-500">
              Our Story
            </p>
            <h2 className="mt-4 text-3xl font-black leading-tight md:text-4xl">
              Built to serve growing brands with practical digital excellence
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-600">
              SLY-TECHNOLOGY started from a simple idea: people and organizations
              need digital solutions that are not only attractive, but also
              useful, reliable, and clear. We saw the need for a brand that
              could bridge creativity and practical execution.
            </p>
            <p className="mt-4 text-base leading-8 text-slate-600">
              Today, we support businesses, institutions, and individuals with
              websites, branding, academic digital assistance, and technical
              services designed to help them operate efficiently and stand out
              with confidence.
            </p>
          </div>

          <div className="overflow-hidden rounded-4xl border border-slate-200 shadow-[0_15px_40px_rgba(2,6,23,0.08)]">
            <img
              src={about}
              alt="SLY-TECHNOLOGY story"
              className="h-full max-h-130 w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#07111B] text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-300">
              Mission & Vision
            </p>
            <h2 className="mt-4 text-3xl font-black md:text-4xl">
              The direction that drives SLY-TECHNOLOGY
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-4xl border border-white/10 bg-white/5 p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-400">
                Our Mission
              </p>
              <p className="mt-5 text-base leading-8 text-white/80">
                To deliver smart, reliable, and practical digital solutions that
                help businesses, institutions, and individuals grow, operate
                efficiently, and stand out with confidence.
              </p>
            </div>

            <div className="rounded-4xl border border-white/10 bg-white/5 p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-300">
                Our Vision
              </p>
              <p className="mt-5 text-base leading-8 text-white/80">
                To become a trusted leader in digital and technical solutions,
                connecting people and organizations to growth, innovation, and
                lasting success.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f8fafc] text-[#07111B]">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-500">
              Our Values
            </p>
            <h2 className="mt-4 text-3xl font-black md:text-4xl">
              What we stand for in every project
            </h2>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-[0_15px_35px_rgba(2,6,23,0.05)]"
              >
                <div
                  className={`mb-5 h-1.5 w-16 rounded-full ${
                    index % 2 === 0 ? 'bg-sky-400' : 'bg-amber-400'
                  }`}
                />
                <h3 className="text-xl font-bold">{value.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {value.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white text-[#07111B]">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-500">
              How We Work
            </p>
            <h2 className="mt-4 text-3xl font-black md:text-4xl">
              A simple process with strong results
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {process.map((step, index) => (
              <div
                key={step.title}
                className="rounded-[1.75rem] border border-slate-200 bg-[#07111B] p-7 text-white shadow-[0_15px_35px_rgba(2,6,23,0.05)]"
              >
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-400">
                  Step 0{index + 1}
                </p>
                <h3 className="mt-3 text-xl font-bold">{step.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/75">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#07111B] text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-6 lg:px-8">
          <div className="rounded-4xl border border-white/10 bg-linear-to-r from-[#0b1622] to-[#11263a] px-6 py-10 text-center shadow-2xl md:px-10">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-300">
              Let’s Build Together
            </p>
            <h3 className="mt-4 text-3xl font-black md:text-4xl">
              Ready to work with SLY-TECHNOLOGY?
            </h3>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-white/75">
              Whether you need a website, brand identity, presentation support,
              or practical digital help, we are ready to connect your ideas to
              real digital success.
            </p>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="mt-6 rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-[#07111B] transition duration-300 hover:bg-sky-400 hover:text-white"
            >
              Start a Conversation
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutUs