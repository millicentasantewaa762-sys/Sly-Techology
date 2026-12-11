import React from 'react'

const Contact = () => {
	const contactMethods = [
		{
			title: 'Email',
			value: 'yourcompanyemail@gmail.com',
			text: 'Send us your project details and we will reply within 24 hours.',
		},
		{
			title: 'Phone',
			value: '+233 XX XXX XXXX',
			text: 'Reach us directly for quick questions and urgent requests.',
		},
		{
			title: 'WhatsApp',
			value: '+233 XX XXX XXXX',
			text: 'Chat with us for easy updates and fast communication.',
		},
		{
			title: 'Location',
			value: 'Ghana',
			text: 'We serve local and remote clients with flexible digital support.',
		},
	]

	const faqs = [
		{
			question: 'How soon can my project start?',
			answer: 'Most projects can start within a few days after consultation and scope confirmation.',
		},
		{
			question: 'Do you work with small businesses and students?',
			answer: 'Yes. We support businesses, startups, communities, and student-focused initiatives.',
		},
		{
			question: 'Can I request a custom service package?',
			answer: 'Absolutely. We can combine branding, web, and support services based on your goals.',
		},
	]

	return (
		<div className="bg-[#07111B] text-white">
			<section className="relative overflow-hidden border-b border-white/10">
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.16),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(251,191,36,0.12),transparent_30%)]" />

				<div className="relative mx-auto max-w-7xl px-4 py-16 text-center md:px-6 lg:px-8 lg:py-24">
					<p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-300">
						Contact SLY-TECHNOLOGY
					</p>
					<h1 className="mt-4 text-4xl font-black leading-tight md:text-5xl lg:text-6xl">
						Let us talk about your next digital project
					</h1>
					<p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-white/75 md:text-lg">
						Tell us what you need and we will guide you with a clear,
						practical plan. Whether it is a website, branding, strategy, or
						digital support, our team is ready to help.
					</p>
				</div>
			</section>

			<section className="bg-white text-[#07111B]">
				<div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 md:px-6 lg:grid-cols-2 lg:px-8">
					<div className="rounded-4xl border border-slate-200 bg-white p-8 shadow-[0_15px_35px_rgba(2,6,23,0.06)] md:p-10">
						<p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-500">
							Send A Message
						</p>
						<h2 className="mt-3 text-3xl font-black md:text-4xl">
							We would love to hear from you
						</h2>

						<form className="mt-7 space-y-5">
							<div>
								<label htmlFor="name" className="mb-2 block text-sm font-semibold text-slate-700">
									Full Name
								</label>
								<input
									id="name"
									type="text"
									placeholder="Enter your full name"
									className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-sky-400"
								/>
							</div>

							<div>
								<label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">
									Email Address
								</label>
								<input
									id="email"
									type="email"
									placeholder="Enter your email"
									className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-sky-400"
								/>
							</div>

							<div>
								<label htmlFor="service" className="mb-2 block text-sm font-semibold text-slate-700">
									Service Needed
								</label>
								<select
									id="service"
									className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-sky-400"
									defaultValue=""
								>
									<option value="" disabled>
										Select a service
									</option>
									<option value="web">Web Design & Development</option>
									<option value="branding">Branding & Identity</option>
									<option value="strategy">Digital Strategy & Consulting</option>
									<option value="academic">Academic Digital Assistance</option>
								</select>
							</div>

							<div>
								<label htmlFor="message" className="mb-2 block text-sm font-semibold text-slate-700">
									Message
								</label>
								<textarea
									id="message"
									rows="5"
									placeholder="Tell us about your project"
									className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-sky-400"
								/>
							</div>

							<button
								type="button"
								className="rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-[#07111B] transition duration-300 hover:bg-sky-400 hover:text-white"
							>
								Send Message
							</button>
						</form>
					</div>

					<div className="space-y-8">
						<div className="rounded-4xl border border-white/10 bg-[#0a1521] p-8 shadow-2xl md:p-10">
							<p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-300">
								Contact Details
							</p>
							<div className="mt-6 space-y-4">
								{contactMethods.map((item) => (
									<div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
										<p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
											{item.title}
										</p>
										<p className="mt-1 text-base font-semibold text-white">{item.value}</p>
										<p className="mt-1 text-sm leading-7 text-white/70">{item.text}</p>
									</div>
								))}
							</div>
						</div>

						<div className="rounded-4xl border border-slate-200 bg-[#f8fafc] p-8 text-[#07111B] shadow-[0_15px_35px_rgba(2,6,23,0.06)] md:p-10">
							<p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-500">
								Quick Answers
							</p>
							<div className="mt-6 space-y-4">
								{faqs.map((item) => (
									<div key={item.question} className="rounded-2xl border border-slate-200 bg-white p-4">
										<p className="text-base font-bold text-[#07111B]">{item.question}</p>
										<p className="mt-2 text-sm leading-7 text-slate-600">{item.answer}</p>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</section>
		</div>
	)
}

export default Contact
