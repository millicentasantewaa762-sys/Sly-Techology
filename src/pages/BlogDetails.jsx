import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { blogPosts } from '../data/blogData'

const BlogDetail = () => {
  const navigate = useNavigate()
  const { slug } = useParams()

  const post = blogPosts.find((item) => item.slug === slug)

  if (!post) {
    return (
      <div className="min-h-screen bg-white px-4 py-20 text-[#07111B] md:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-[2rem] border border-slate-200 bg-[#f8fafc] p-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-500">
            Article Not Found
          </p>
          <h1 className="mt-4 text-3xl font-black">This article does not exist</h1>
          <p className="mt-4 text-slate-600">
            The link may be wrong, or the post may not be available yet.
          </p>
          <button
            type="button"
            onClick={() => navigate('/blogs')}
            className="mt-6 inline-block rounded-full bg-[#07111B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-500"
          >
            Back to Blog
          </button>
        </div>
      </div>
    )
  }

  const relatedPosts = blogPosts
    .filter((item) => item.slug !== post.slug && item.category === post.category)
    .slice(0, 3)

  return (
    <div className="bg-white text-[#07111B]">
      <section className="relative h-screen max-h-screen w-full overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
        
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/60" />

        <div className="relative flex h-full flex-col justify-between px-4 py-8 md:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigate('/blogs')}
            className="inline-block w-fit rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition backdrop-blur hover:border-sky-300 hover:text-sky-300"
          >
            ← Back to Blog
          </button>

          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-sky-200">
              <span>{post.category}</span>
              <span>•</span>
              <span>{post.date}</span>
              <span>•</span>
              <span>{post.readTime}</span>
            </div>

            <h1 className="mt-6 max-w-4xl text-4xl font-black leading-tight text-white md:text-5xl lg:text-6xl">
              {post.title}
            </h1>

            <p className="mt-6 max-w-3xl text-base leading-8 text-white/90 md:text-lg">
              {post.excerpt}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 py-16 md:px-6 lg:px-8">
          <article className="mx-auto max-w-3xl">
            {post.content.map((paragraph, index) => (
              <p
                key={index}
                className="mb-6 text-base leading-8 text-slate-700 md:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </article>
        </div>
      </section>

      <section className="bg-[#f8fafc]">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-500">
              Related Posts
            </p>
            <h2 className="mt-3 text-3xl font-black md:text-4xl">
              More articles you may like
            </h2>
          </div>

          {relatedPosts.length === 0 ? (
            <div className="rounded-[2rem] border border-slate-200 bg-white p-8 text-slate-600 shadow-[0_15px_35px_rgba(2,6,23,0.05)]">
              No related articles yet in this category.
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {relatedPosts.map((item) => (
                <article
                  key={item.slug}
                  className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_15px_40px_rgba(2,6,23,0.05)]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-56 w-full object-cover"
                  />

                  <div className="p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                      {item.category}
                    </p>

                    <h3 className="mt-4 text-xl font-black leading-7 text-[#07111B]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {item.excerpt}
                    </p>

                    <button
                      type="button"
                      onClick={() => navigate(`/blogs/${item.slug}`)}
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
    </div>
  )
}

export default BlogDetail