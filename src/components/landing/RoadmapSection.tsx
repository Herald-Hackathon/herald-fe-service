import { motion } from "framer-motion";
import { useUiStore } from "@/stores/uiStore";

export default function RoadmapSection() {
	const { theme } = useUiStore();

	return (
		<motion.section
			initial={{ opacity: 0, y: 50 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.2 }}
			transition={{ duration: 0.6, ease: "easeOut" }}
			className="relative z-10 py-20 px-6"
		>
			<div className="max-w-5xl mx-auto">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.5 }}
					className="text-center mb-16"
				>
					<div className="inline-block px-4 py-2 rounded-full bg-(--green-dim) border border-(--green)/20 mb-4">
						<span className="text-sm text-(--green-bright) font-medium">
							Roadmap
						</span>
					</div>
					<h2 className="text-4xl md:text-5xl font-bold mb-4">
						{theme === "dark" ? (
							<span className="bg-linear-to-r from-white to-(--text-secondary) bg-clip-text text-transparent">
								Where we've been, where we're going
							</span>
						) : (
							<span className="bg-linear-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
								Where we've been, where we're going
							</span>
						)}
					</h2>
				</motion.div>

				<div className="relative">
					{/* Timeline line */}
					<div className="absolute left-8 top-0 bottom-0 w-0.5 bg-linear-to-b from-(--green) to-(--green-dim)" />

					<div className="space-y-12">
						{[
							{
								period: "Feb 2026",
								title: "Foundation",
								items: ["Platform concept and initial development"],
							},
							{
								period: "Mar 2026",
								title: "MVP Launch",
								items: ["MVP launch on Hedera testnet and beta user testing"],
							},
							{
								period: "Q2 2026",
								title: "Mainnet & Expansion",
								items: [
									"Expand supported assets",
									"Launch mainnet version",
									"Ecosystem integrations with lending and dex",
								],
							},
						].map((milestone, idx) => (
							<motion.div
								key={idx}
								initial={{ opacity: 0, x: -50 }}
								whileInView={{ opacity: 1, x: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.6, delay: idx * 0.2 }}
								className="relative pl-20"
							>
								<div className="absolute left-0 w-16 h-16 rounded-full bg-linear-to-br from-(--green) to-(--green-bright) flex items-center justify-center border-4 border-(--bg-primary)">
									<div className="w-3 h-3 rounded-full bg-white" />
								</div>
								<div className="p-6 rounded-2xl bg-(--glass-bg) border border-(--border) backdrop-blur-sm hover:border-(--green)/50 transition-all duration-300">
									<div className="text-sm text-(--green-bright) font-semibold mb-2">
										{milestone.period}
									</div>
									<h3 className="text-2xl font-semibold mb-3">
										{milestone.title}
									</h3>
									<ul className="space-y-2">
										{milestone.items.map((item, itemIdx) => (
											<li
												key={itemIdx}
												className="text-(--text-secondary) flex items-start gap-2"
											>
												<span className="text-(--green) mt-1">•</span>
												<span>{item}</span>
											</li>
										))}
									</ul>
								</div>
							</motion.div>
						))}
					</div>
				</div>
			</div>
		</motion.section>
	);
}
