import { motion } from "framer-motion";
import { useUiStore } from "@/stores/uiStore";

export default function FeaturesSection() {
	const { theme } = useUiStore();

	return (
		<motion.section
			id="features"
			initial={{ opacity: 0, y: 50 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.2 }}
			transition={{ duration: 0.6, ease: "easeOut" }}
			className="relative scroll-mt-20 z-10 py-20 px-6"
		>
			<div className="max-w-6xl mx-auto">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.5 }}
					className="text-center mb-16"
				>
					<div className="inline-block px-4 py-2 rounded-full bg-(--green-dim) border border-(--green)/20 mb-4">
						<span className="text-sm text-(--green-bright) font-medium">
							Key Features
						</span>
					</div>
					<h2 className="text-4xl md:text-5xl font-bold mb-4">
						{theme === "dark" ? (
							<span className="bg-linear-to-r from-white to-(--text-secondary) bg-clip-text text-transparent">
								Built for Performance
							</span>
						) : (
							<span className="bg-linear-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
								Built for Performance
							</span>
						)}
					</h2>
					<p className="text-lg text-(--text-secondary) max-w-3xl mx-auto">
						Combining Hedera's speed with DeFi-native leverage infrastructure
						for a seamless trading experience.
					</p>
				</motion.div>

				<div className="grid md:grid-cols-3 gap-6">
					{[
						{
							icon: "⚡",
							title: "Atomic Leverage Lifecycle",
							description:
								"Open, manage, and close leveraged positions in a single atomic flow - eliminating fragmented borrowing and execution risk.",
						},
						{
							icon: "🔒",
							title: "Integrated Risk Engine",
							description:
								"Built on Hedera infrastructure, leveraging native liquidity layers to enable secure and capital-efficient on-chain leverage.",
						},
						{
							icon: "🛡️",
							title: "Capital-Efficient Dual Collateral Model",
							description:
								"Support both HBAR and USDC as collateral, maximizing capital utilization while maintaining transparent health factor tracking.",
						},
					].map((feature, idx) => (
						<motion.div
							key={idx}
							initial={{ opacity: 0, scale: 0.9 }}
							whileInView={{ opacity: 1, scale: 1 }}
							viewport={{ once: true }}
							transition={{ duration: 0.5, delay: idx * 0.15 }}
							className="group p-8 rounded-2xl bg-(--glass-bg) border border-(--border) backdrop-blur-sm hover:border-(--green)/50 hover:shadow-(--glow-green) transition-all duration-300"
						>
							<div className="text-4xl mb-4">{feature.icon}</div>
							<h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
							<p className="text-(--text-secondary) leading-relaxed">
								{feature.description}
							</p>
						</motion.div>
					))}
				</div>
			</div>
		</motion.section>
	);
}
