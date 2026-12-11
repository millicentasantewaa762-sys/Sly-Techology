import React, { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { blogPosts } from '../data/blogData'

const Blogs = () => {
  const navigate = useNavigate()
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = useMemo(() => {
    return ['All', ...new Set(blogPosts.map((post) => post.category))]
  }, [])

  const filteredPosts = useMemo(() => {
    if (activeCategory === 'All') return blogPosts
    return blogPosts.filter((post) => post.category === activeCategory)
  }, [activeCategory])

  const featuredPost = filteredPosts[0] || blogPosts[0]
  const otherPosts =
    filteredPosts.length > 1 ? filteredPosts.slice(1) : []

  return (
    <div className="bg-white text-[#07111B]">
      <section className="relative overflow-hidden bg-[#07111B] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.16),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(251,191,36,0.14),transparent_28%)]" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 text-center md:px-6 lg:px-8 lg:py-28">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-300">
            Blog & Insights
          </p>

          <h1 className="mx-auto mt-4 max-w-4xl text-4xl font-black leading-tight md:text-5xl lg:text-6xl">
            Helpful ideas for smarter brands, better websites, and digital growth
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-white/75 md:text-lg">
            Explore practical articles, branding advice, web strategy tips, and
            digital support insights from SLY-TECHNOLOGY.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  activeCategory === category
                    ? 'bg-amber-400 text-[#07111B]'
                    : 'border border-white/15 bg-white/5 text-white hover:border-sky-400 hover:text-sky-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f8fafc]">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-500">
              Featured Article
            </p>
            <h2 className="mt-3 text-3xl font-black md:text-4xl">
              {activeCategory === 'All'
                ? 'Start with the most important read'
                : `${activeCategory} spotlight`}
            </h2>
          </div>

          <article className="grid overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-[0_20px_50px_rgba(2,6,23,0.06)] lg:grid-cols-2">
            <div className="h-full">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="h-full min-h-80 w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-center p-8 md:p-10">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                <span>{featuredPost.category}</span>
                <span>•</span>
                <span>{featuredPost.date}</span>
                <span>•</span>
                <span>{featuredPost.readTime}</span>
              </div>

              <h3 className="mt-5 text-3xl font-black leading-tight text-[#07111B]">
                {featuredPost.title}
              </h3>

              <p className="mt-5 text-base leading-8 text-slate-600">
                {featuredPost.excerpt}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => navigate(`/blogs/${featuredPost.slug}`)}
                  className="rounded-full bg-[#07111B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-500"
                >
                  Read Featured Post
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="bg-white text-[#07111B]">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-500">
                Latest Articles
              </p>
              <h2 className="mt-3 text-3xl font-black md:text-4xl">
                Fresh ideas from the SLY-TECHNOLOGY desk
              </h2>
            </div>

            <p className="max-w-xl text-sm leading-7 text-slate-600">
              {activeCategory === 'All'
                ? 'A mockup collection of useful articles for businesses, students, and growing brands.'
                : `Showing posts in ${activeCategory}.`}
            </p>
          </div>

          {otherPosts.length === 0 ? (
            <div className="rounded-4xl border border-slate-200 bg-[#f8fafc] p-10 text-center">
              <h3 className="text-2xl font-black">Only one post in this category for now</h3>
              <p className="mt-3 text-slate-600">
                You can keep it like this in mockup stage, or later add more posts to this category.
              </p>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {otherPosts.map((post) => (
                <article
                  key={post.slug}
                  className="group overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-[0_15px_40px_rgba(2,6,23,0.05)] transition duration-300 hover:-translate-y-1"
                >
                  <div className="overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                      <span>{post.category}</span>
                      <span>•</span>
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h3 className="mt-4 text-xl font-black leading-7 text-[#07111B]">
                      {post.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {post.excerpt}
                    </p>

                    <button
                      type="button"
                      onClick={() => navigate(`/blogs/${post.slug}`)}
                      className="mt-5 inline-block rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-[#07111B] transition hover:bg-sky-400 hover:text-white"
                    >
                      Read Article
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-[#07111B] text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-6 lg:px-8">
          <div className="rounded-4xl border border-white/10 bg-linear-to-r from-[#0b1622] to-[#11263a] px-6 py-10 text-center shadow-2xl md:px-10">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-400">
              Suggest a Topic
            </p>

            <h3 className="mt-4 text-3xl font-black md:text-4xl">
              Want us to write about a specific challenge?
            </h3>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-white/75">
              We can create content around branding, websites, business growth,
              digital tools, and academic support topics that matter to your audience.
            </p>

            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="mt-6 inline-block rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-[#07111B] transition duration-300 hover:bg-sky-400 hover:text-white"
            >
              Suggest a Topic
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Blogs