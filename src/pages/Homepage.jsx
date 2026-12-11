import React from 'react'
import { useNavigate } from 'react-router-dom'
import hero from '../assets/hero.jpg'
import small from '../assets/small.jpg'
import whyus from '../assets/whyus.jpg'
import client1 from '../assets/client1.jpg'
import client2 from '../assets/client2.jpg'
import client3 from '../assets/client3.jpg'
import blog1 from '../assets/blog1.jpg'
import blog2 from '../assets/blog2.jpg'
import blog3 from '../assets/blog3.jpg'

const Homepage = () => {
  const navigate = useNavigate()

  const trustedBrands = [
    {
      name: 'SBL COSMETICS',
      text: 'Beauty branding and digital presentation with a polished modern look.',
    },
    {
      name: 'YOLO HOSTEL HUBS',
      text: 'A strong student-focused housing brand with a practical digital presence.',
    },
    {
      name: 'MERBS CONNECT',
      text: 'A volunteer-driven academic support community serving mathematics students.',
    },
    {
      name: 'ORAIOS',
      text: 'A local food brand building visibility and trust through smart presentation.',
    },
  ]

  const offers = [
    {
      name: 'Web Design & Development',
      text: 'Professional, responsive websites, landing pages, portfolio sites, logos, flyers, and other digital design services that strengthen your brand.',
    },
    {
      name: 'Branding & Identity',
      text: 'We create bold and memorable brand visuals that help your business stand out and connect with the right audience.',
    },
    {
      name: 'Consulting & Strategy',
      text: 'Smart guidance and practical planning to help you move from idea to execution with confidence.',
    },
    {
      name: 'Academic Digital Assistance',
      text: 'Project support, PowerPoint design, typing, documentation, and digital help for students and institutions.',
    },
  ]

  const blogs = [
    {
      title: '5 Essential Tips for Building a Strong Brand Identity',
      excerpt:
        'Discover the key elements of a compelling brand identity and how to create one that resonates with your audience.',
      image: blog1,
    },
    {
      title: 'The Future of Digital Marketing: Trends to Watch',
      excerpt:
        'Explore the latest trends shaping the digital marketing landscape and how to stay ahead of the curve.',
      image: blog2,
    },
    {
      title: 'Maximizing Your Online Presence: A Guide for Small Businesses',
      excerpt:
        'Learn how to build a strong online presence that drives traffic and converts visitors into customers.',
      image: blog3,
    },
  ]

  const whyChooseUs = [
    {
      title: 'Personalised Strategy',
      text: 'Every solution is shaped around your brand, your audience, and your real goals.',
    },
    {
      title: 'Reliable Delivery',
      text: 'We focus on clean execution, strong communication, and dependable results.',
    },
    {
      title: 'Creative Expertise',
      text: 'From branding to websites, we combine design thinking with practical digital skills.',
    },
    {
      title: 'Ongoing Support',
      text: 'We stay available to guide, improve, and support your business as it grows.',
    },
  ]

  const testimonials = [
    {
      text: 'SLY-TECHNOLOGY transformed our online presence with a stunning website and cohesive branding. Their team was responsive, creative, and truly understood our vision.',
      name: 'Sarah M.',
      role: 'Founder, SBL Cosmetics',
      image: client1,
    },
    {
      text: 'The SLY-TECHNOLOGY team delivered exceptional results for our student housing brand. They created a modern, user-friendly website that perfectly captures our mission.',
      name: 'James T.',
      role: 'CEO, YOLO Hostel Hubs',
      image: client2,
    },
    {
      text: 'Working with SLY-TECHNOLOGY was a game-changer for our academic support community. Their digital solutions helped us reach more students and expand our impact.',
      name: 'Emily R.',
      role: 'Co-founder, Merbs Connect',
      image: client3,
    },
  ]

  return (
    <div className="bg-[#07111B] text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.15),transparent_25%),radial-gradient(circle_at_bottom_right,rgba(251,191,36,0.12),transparent_25%)]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-14 md:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-20">
          <div className="content">
            <button className="mb-5 rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-sky-300">
              Building Digital Confidence
            </button>

            <p className="mb-4 text-sm uppercase tracking-[0.35em] text-amber-400">
              Welcome to SLY-TECHNOLOGY
            </p>

            <h1 className="mb-6 max-w-2xl text-4xl font-black leading-tight md:text-5xl lg:text-6xl">
              <span className="text-sky-400">Smart</span> Ideas <br />
              For Your <span className="text-amber-400">Brand</span> <br />
              And Business Growth
            </h1>

            <p className="mb-8 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
              SLY-TECHNOLOGY helps people and organizations move forward with
              professional websites, branding support, academic digital
              assistance, and reliable technical solutions built for real needs.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="rounded-full bg-amber-400 px-6 py-3 font-semibold text-[#07111B] transition duration-300 hover:scale-105 hover:bg-sky-400"
              >
                Get Started
              </button>

              <a href="https://youtu.be/7rTaQb9R7C0?si=FIcU7HAXIJ-QBX9w" target="_blank" rel="noopener noreferrer">
                <button className="rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition duration-300 hover:border-sky-400 hover:text-sky-300">
                  Watch Video
                </button>
              </a>
            </div>
          </div>

          <div className="Heroimage relative w-full">
            <div className="imagecontainer overflow-hidden rounded-[2rem] border border-white/10 bg-[#0d1a28] shadow-2xl">
              <img
                src={hero}
                alt="SLY-TECHNOLOGY hero"
                className="h-full max-h-[560px] w-full object-cover"
              />
            </div>

            <div className="ImageInnercontent">
              <div className="absolute left-4 top-4 rounded-2xl border border-amber-400/20 bg-[#0b1622]/90 px-4 py-3 shadow-lg backdrop-blur md:left-6 md:top-6">
                <button className="rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-[#07111B]">
                  32% Discount
                </button>
                <p className="mt-2 text-sm text-white/80">
                  On selected branding and startup packages
                </p>
              </div>

              <div className="absolute -bottom-5 right-4 flex items-center gap-3 rounded-2xl border border-sky-400/20 bg-[#0b1622] p-3 shadow-xl md:right-6">
                <div className="h-14 w-14 overflow-hidden rounded-xl border border-white/10">
                  <img
                    src={small}
                    alt="Creative team preview"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    Creative Support
                  </p>
                  <p className="text-xs text-white/65">
                    Web, branding & digital help
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#0a1521]">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-300">
              Trusted Connections
            </p>
            <h2 className="mt-3 text-3xl font-black text-white md:text-4xl">
              Brands and communities we proudly support
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-white/70">
              We are building solutions for growing businesses, student-focused
              initiatives, and local brands that want a stronger digital
              presence.
            </p>
          </div>

        <div className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-amber-400 py-5 text-[#07111B]">
          <div className="marquee-track flex w-max items-center gap-50 whitespace-nowrap px-6">
            {[...trustedBrands, ...trustedBrands].map((brand, index) => (
              <div
                key={`${brand.name}-${index}`}
                className="flex w-[320px] shrink-0 flex-col items-center justify-center text-center"
              >
                <p className="text-base font-bold uppercase tracking-wide">
                  {brand.name}
                </p>
                <p className="text-sm leading-6 text-[#07111B]/80">
                  {brand.text}
                </p>
              </div>
            ))}
          </div>
        </div>
        </div>
      </section>

      <section className="bg-white text-[#07111B]">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <button className="rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-sky-700">
              What We Offer
            </button>
            <h2 className="mt-4 text-3xl font-black md:text-4xl">
              We Solve Digital Challenges with Creative Technology
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600">
              Our services are designed to help businesses, students, and
              growing brands present themselves professionally and move with
              confidence.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-4">
            {offers.map((offer, index) => (
              <div
                key={offer.name}
                className="group rounded-[2rem] border border-slate-200 bg-[#07111B] p-6 text-white shadow-[0_15px_40px_rgba(2,6,23,0.08)] transition duration-300 hover:-translate-y-1"
              >
                <div
                  className={`mb-5 h-1.5 w-20 rounded-full ${
                    index % 2 === 0 ? 'bg-sky-400' : 'bg-amber-400'
                  }`}
                />
                <h3 className="text-xl font-bold">{offer.name}</h3>
                <p className="mt-4 text-sm leading-7 text-white/70">
                  {offer.text}
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/services')}
                  className="mt-6 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#07111B] transition hover:bg-sky-400 hover:text-white"
                >
                  Learn More
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#07111B] text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 md:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl">
              <img
                src={whyus}
                alt="Why SLY-TECHNOLOGY"
                className="h-full max-h-[560px] w-full object-cover"
              />
            </div>

            <div className="absolute bottom-5 left-5 rounded-2xl border border-amber-400/20 bg-[#0b1622]/90 px-5 py-4 shadow-xl backdrop-blur">
              <p className="text-xs uppercase tracking-[0.25em] text-amber-400">
                Experience
              </p>
              <p className="mt-1 text-lg font-bold text-white">
                Trusted creative support
              </p>
            </div>
          </div>

          <div>
            <button className="rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-sky-300">
              Why Choose Us
            </button>

            <h2 className="mt-5 text-3xl font-black leading-tight md:text-4xl">
              A smarter way to build your brand and reach a wider audience
            </h2>

            <p className="mt-5 text-base leading-8 text-white/75">
              We combine strategy, design, and digital execution to help brands
              look better, communicate clearly, and grow with confidence.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {whyChooseUs.map((item) => (
                <div
                  key={item.title}
                  className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5"
                >
                  <p className="text-base font-bold text-white">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-white/70">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => navigate('/about')}
              className="mt-8 rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-[#07111B] transition duration-300 hover:bg-sky-400 hover:text-white"
            >
              Discover Our Story
            </button>
          </div>
        </div>
      </section>

      <section className="bg-[#f8fafc] text-[#07111B]">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <button className="rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-amber-600">
              Client Stories
            </button>
            <h2 className="mt-4 text-3xl font-black md:text-4xl">
              What Our Clients Say
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600">
              Real feedback from brands and communities we have supported with
              smart digital solutions.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {testimonials.map((item) => (
              <div
                key={item.name}
                className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-[0_15px_40px_rgba(2,6,23,0.06)]"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-500">
                  ★★★★★
                </p>
                <p className="mt-5 text-sm leading-8 text-slate-600">
                  “{item.text}”
                </p>

                <div className="mt-6 flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-bold text-[#07111B]">{item.name}</p>
                    <p className="text-sm text-slate-500">{item.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#07111B] text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-[2rem] border border-white/10 bg-gradient-to-r from-[#0b1622] to-[#102437] p-8 shadow-2xl lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-300">
                Free Consultation
              </p>
              <h2 className="mt-3 text-3xl font-black leading-tight md:text-4xl">
                Ready to elevate your brand to the next level?
              </h2>
              <p className="mt-4 text-base leading-8 text-white/75">
                Let’s talk about your website, branding, design work, or digital
                project and find the best way to move it forward.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-[#07111B] transition duration-300 hover:bg-sky-400 hover:text-white"
            >
              Schedule a Consultation
            </button>
          </div>
        </div>
      </section>

      <section className="bg-white text-[#07111B]">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <button className="rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-sky-700">
              Blog & News
            </button>
            <h2 className="mt-4 text-3xl font-black md:text-4xl">
              Stay ahead with expert insights, tips, and trends
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600">
              Helpful content for businesses, creatives, students, and brands
              looking to grow in the digital space.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {blogs.map((blog) => (
              <div
                key={blog.title}
                className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_15px_40px_rgba(2,6,23,0.06)]"
              >
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="h-56 w-full object-cover"
                />

                <div className="p-6">
                  <h3 className="text-lg font-bold leading-7 text-[#07111B]">
                    {blog.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {blog.excerpt}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('/blogs')}
                    className="mt-5 text-sm font-semibold text-amber-500 transition hover:text-sky-500"
                  >
                    Read More Blogs
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Homepage