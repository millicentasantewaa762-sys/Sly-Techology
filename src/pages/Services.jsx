import React from 'react'
import { useNavigate } from 'react-router-dom'
import hero from '../assets/hero.jpg'
import services from '../assets/services.jpg'

const Services = () => {
	const navigate = useNavigate()

	const coreServices = [
		{
			title: 'Web Design & Development',
			text: 'Responsive websites, landing pages, and business platforms built for speed, clarity, and user trust.',
			items: ['Business websites', 'Portfolio sites', 'Landing pages', 'Website maintenance'],
		},
		{
			title: 'Brand Identity & Design',
			text: 'Visual identity systems that make your business memorable and consistent across digital channels.',
			items: ['Logo design', 'Brand color systems', 'Flyers and graphics', 'Social media assets'],
		},
		{
			title: 'Digital Strategy & Consulting',
			text: 'Practical guidance that helps you choose the right tools, messaging, and rollout plan for growth.',
			items: ['Brand positioning', 'Content direction', 'Campaign support', 'Growth roadmaps'],
		},
		{
			title: 'Academic Digital Assistance',
			text: 'Reliable support for students and institutions with project formatting and digital presentation needs.',
			items: ['Presentation design', 'Typing and documentation', 'Project formatting', 'Digital submissions'],
		},
	]

	const workflow = [
		{
			title: 'Consultation',
			text: 'We begin by understanding your goals, timeline, and current digital challenges.',
		},
		{
			title: 'Planning',
			text: 'We define a clear scope, deliverables, and execution strategy to avoid confusion.',
		},
		{
			title: 'Execution',
			text: 'Your project is designed and built with regular progress updates and quality checks.',
		},
		{
			title: 'Delivery & Support',
			text: 'We launch, hand over assets, and remain available for improvements and guidance.',
		},
	]

	const reasons = [
		'Clear communication from start to finish',
		'Strong balance of creativity and practical execution',
		'Tailored solutions instead of one-size-fits-all templates',
		'Ongoing support for updates and growth',
	]

	return (
		<div className="bg-[#07111B] text-white">
			<section className="relative overflow-hidden border-b border-white/10">
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.16),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(251,191,36,0.14),transparent_30%)]" />

				<div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 md:px-6 lg:grid-cols-2 lg:items-center lg:px-8 lg:py-24">
					<div>
						<p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-300">
							Our Services
						</p>
						<h1 className="mt-4 text-4xl font-black leading-tight md:text-5xl lg:text-6xl">
							Smart digital services built for real growth
						</h1>
						<p className="mt-6 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
							We help businesses, institutions, and creators move faster with
							design, development, strategy, and practical digital support that
							delivers measurable value.
						</p>

						<div className="mt-8 flex flex-wrap gap-4">
							<button
								type="button"
								onClick={() => navigate('/contact')}
								className="rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-[#07111B] transition duration-300 hover:bg-sky-400 hover:text-white"
							>
								Request a Service
							</button>
							<button
								type="button"
								onClick={() => navigate('/contact')}
								className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:border-sky-300 hover:text-sky-300"
							>
								Talk to Our Team
							</button>
						</div>
					</div>

					<div className="overflow-hidden rounded-4xl border border-white/10 shadow-2xl">
						<img
							src={services}
							alt="SLY-TECHNOLOGY digital services"
							className="h-full max-h-155 w-full object-cover"
						/>
					</div>
				</div>
			</section>

			<section className="bg-white text-[#07111B]">
				<div className="mx-auto max-w-7xl px-4 py-20 md:px-6 lg:px-8">
					<div className="mb-12 text-center">
						<p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-500">
							Service Categories
						</p>
						<h2 className="mt-4 text-3xl font-black md:text-4xl">
							What we can do for your brand and business
						</h2>
					</div>

					<div className="grid gap-8 md:grid-cols-2">
						{coreServices.map((service, index) => (
							<article
								key={service.title}
								className="rounded-4xl border border-slate-200 bg-white p-7 shadow-[0_15px_35px_rgba(2,6,23,0.06)]"
							>
								<div
									className={`h-1.5 w-24 rounded-full ${
										index % 2 === 0 ? 'bg-sky-400' : 'bg-amber-400'
									}`}
								/>
								<h3 className="mt-5 text-2xl font-black">{service.title}</h3>
								<p className="mt-3 text-sm leading-7 text-slate-600">{service.text}</p>

								<ul className="mt-5 grid grid-cols-1 gap-2 text-sm text-slate-700 sm:grid-cols-2">
									{service.items.map((item) => (
										<li key={item} className="rounded-xl bg-slate-100 px-3 py-2 font-medium">
											{item}
										</li>
									))}
								</ul>
							</article>
						))}
					</div>
				</div>
			</section>

			<section className="bg-[#0a1521] text-white">
				<div className="mx-auto max-w-7xl px-4 py-20 md:px-6 lg:px-8">
					<div className="mb-12 text-center">
						<p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-300">
							Our Workflow
						</p>
						<h2 className="mt-4 text-3xl font-black md:text-4xl">
							A simple process that keeps projects on track
						</h2>
					</div>

					<div className="grid gap-7 md:grid-cols-2 lg:grid-cols-4">
						{workflow.map((step, index) => (
							<div
								key={step.title}
								className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6"
							>
								<p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-400">
									0{index + 1}
								</p>
								<h3 className="mt-3 text-lg font-bold text-white">{step.title}</h3>
								<p className="mt-3 text-sm leading-7 text-white/75">{step.text}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			<section className="bg-[#f8fafc] text-[#07111B]">
				<div className="mx-auto max-w-7xl px-4 py-20 md:px-6 lg:px-8">
					<div className="grid gap-12 lg:grid-cols-2 lg:items-center">
						<div>
							<p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-500">
								Why Clients Choose SLY-TECHNOLOGY
							</p>
							<h2 className="mt-4 text-3xl font-black leading-tight md:text-4xl">
								Solid execution with practical business focus
							</h2>
							<ul className="mt-6 space-y-3 text-base text-slate-700">
								{reasons.map((reason) => (
									<li key={reason} className="rounded-xl border border-slate-200 bg-white px-4 py-3">
										{reason}
									</li>
								))}
							</ul>
						</div>

						<div className="rounded-4xl border border-slate-200 bg-white p-8 shadow-[0_15px_35px_rgba(2,6,23,0.06)] md:p-10">
							<p className="text-sm font-semibold uppercase tracking-[0.25em] text-sky-600">
								Need a custom service package?
							</p>
							<h3 className="mt-4 text-2xl font-black md:text-3xl">
								Let us shape a plan around your exact needs
							</h3>
							<p className="mt-4 text-base leading-8 text-slate-600">
								Tell us your goals and we will recommend the best combination of
								design, development, and support services to move your project
								forward.
							</p>
							<button
								type="button"
								onClick={() => navigate('/contact')}
								className="mt-6 rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-[#07111B] transition duration-300 hover:bg-sky-400 hover:text-white"
							>
								Book a Free Consultation
							</button>
						</div>
					</div>
				</div>
			</section>
		</div>
	)
}

export default Services
