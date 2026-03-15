import { TrendingUp, Wallet, Settings, DollarSign } from "lucide-react";
import { motion } from "framer-motion";
import { useUiStore } from "@/stores/uiStore";

export default function HowItWorksSection() {
	const { theme } = useUiStore();

	return (
		<motion.section
			id="how-it-works"
			initial={{ opacity: 0, y: 50 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.2 }}
			transition={{ duration: 0.6, ease: "easeOut" }}
			className="relative z-10 py-20 px-6 scroll-mt-20"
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
							How it works
						</span>
					</div>
					<h2 className="text-4xl md:text-5xl font-bold mb-4">
						{theme === "dark" ? (
							<span className="bg-linear-to-r from-white to-(--text-secondary) bg-clip-text text-transparent">
								Trade in three simple steps
							</span>
						) : (
							<span className="bg-linear-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
								Trade in three simple steps
							</span>
						)}
					</h2>
				</motion.div>

				<div className="space-y-8">
					{[
						{
							icon: Wallet,
							step: "01",
							title: "Connect Wallet",
							description:
								"Connect your HashPack or Metamask wallet in one click. No registration, no personal info required.",
						},
						{
							icon: Settings,
							step: "02",
							title: "Choose Your Position",
							description:
								"Select a trading pair, set your leverage level, and deposit amount",
						},
						{
							icon: TrendingUp,
							step: "03",
							title: "Open & Manage",
							description:
								"Execute your trade with sub-second finality. Monitor PnL in real-time, add margin or close anytime.",
						},
						{
							icon: DollarSign,
							step: "04",
							title: "Collect Profits",
							description:
								"Close your position and withdraw directly to your wallet. No delays, no hidden fees.",
						},
					].map((item, idx) => {
						// const Icon = item.icon;
						return (
							<motion.div
								key={idx}
								initial={{ opacity: 0, x: -30 }}
								whileInView={{ opacity: 1, x: 0 }}
								viewport={{ once: true }}
								transition={{ duration: 0.5, delay: idx * 0.1 }}
								className="group flex gap-6 p-8 rounded-2xl bg-(--glass-bg) border border-(--border) backdrop-blur-sm hover:border-(--green)/50 transition-all duration-300"
							>
								<div className="shrink-0">
									{/* <div className="w-14 h-14 rounded-xl bg-linear-to-br from-(--green) to-(--green-bright) flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
										<Icon className="w-7 h-7 text-white" />
									</div> */}
									<div className="text-4xl font-bold bg-linear-to-br from-(--green) to-(--green-bright) bg-clip-text text-transparent opacity-30 group-hover:opacity-100 transition-opacity">
										{item.step}
									</div>
								</div>
								<div className="flex-1">
									<h3 className="text-2xl font-semibold mb-2">{item.title}</h3>
									<p className="text-(--text-secondary) text-lg">
										{item.description}
									</p>
								</div>
							</motion.div>
						);
					})}
				</div>
			</div>
		</motion.section>
	);
}
