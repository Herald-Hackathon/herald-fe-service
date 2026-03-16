import { Link } from "react-router";
import { motion } from "framer-motion";
import { Rocket, FileText, FileCode, Shield, Lock } from "lucide-react";
import { ROUTES } from "@/configs";

const XIcon = () => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		viewBox="0 0 24 24"
		fill="currentColor"
	>
		<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
	</svg>
);

const TelegramIcon = () => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		viewBox="0 0 24 24"
		fill="currentColor"
	>
		<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
	</svg>
);

const DiscordIcon = () => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		viewBox="0 0 24 24"
		fill="currentColor"
	>
		<path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z" />
	</svg>
);

export default function FooterLanding() {
	return (
		<motion.footer
			initial={{ opacity: 0, y: 30 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.1 }}
			transition={{ duration: 0.6, ease: "easeOut" }}
			className="relative z-10 mt-32"
		>
			{/* Gradient Overlay */}
			<div className="absolute inset-0 bg-linear-to-b from-transparent via-(--bg-primary) to-(--bg-secondary) pointer-events-none" />

			{/* Main Footer */}
			<div className="relative border-t border-(--border)">
				<div className="max-w-7xl mx-auto px-6 py-16">
					{/* Top Section - Logo & Tagline */}
					<div className="text-center mb-16">
						<Link to={ROUTES.LANDING} className="inline-block mb-6 group">
							<motion.div
								className="flex items-center gap-3 px-6 py-3 rounded-2xl border border-(--border) bg-(--glass-bg) backdrop-blur-sm group-hover:border-(--green)/50 transition-all"
								whileHover={{ scale: 1.02 }}
								transition={{ type: "spring", stiffness: 400, damping: 17 }}
							>
								<img
									src="/images/logo.png"
									alt="Herald"
									className="h-10 group-hover:scale-110 transition-transform"
								/>
							</motion.div>
						</Link>
						<p className="text-base text-(--text-secondary) max-w-2xl mx-auto leading-relaxed">
							The first decentralized leverage trading protocol on Hedera.{" "}
							<span className="text-(--green)">
								Fast, cheap, and trustless.
							</span>
						</p>
					</div>

					{/* Links Grid */}
					<div className="grid md:grid-cols-3 gap-8 mb-12">
						{/* Product */}
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.5, delay: 0.1 }}
							className="group"
						>
							<div className="p-6 h-full rounded-2xl bg-(--glass-bg) border border-(--border) backdrop-blur-sm hover:border-(--green)/30 transition-all">
								<h4 className="text-sm font-bold text-(--green) uppercase tracking-wider mb-5 flex items-center gap-2">
									<span className="w-1.5 h-1.5 rounded-full bg-(--green) animate-pulse" />
									Product
								</h4>
								<div className="flex items-center gap-3">
									{[
										{ Icon: Rocket, to: ROUTES.APP, label: "Launch App" },
										{
											Icon: FileText,
											href: "#",
											label: "Documentation",
										},
										{ Icon: FileCode, href: "#", label: "Smart Contracts" },
									].map((item, idx) => (
										<motion.div
											key={idx}
											whileHover={{ scale: 1.1, y: -2 }}
											whileTap={{ scale: 0.95 }}
											transition={{
												type: "spring",
												stiffness: 400,
												damping: 17,
											}}
										>
											{item.to ? (
												<Link
													to={item.to}
													aria-label={item.label}
													className="group/social w-11 h-11 rounded-xl bg-linear-to-br from-(--bg-tertiary) to-(--bg-secondary) border border-(--border) flex items-center justify-center hover:border-(--green)/50 hover:shadow-(--glow-green) transition-all"
												>
													<item.Icon className="w-5 h-5 text-(--text-secondary) group-hover/social:text-(--green) transition-colors" />
												</Link>
											) : (
												<a
													href={item.href}
													aria-label={item.label}
													className="group/social w-11 h-11 rounded-xl bg-linear-to-br from-(--bg-tertiary) to-(--bg-secondary) border border-(--border) flex items-center justify-center hover:border-(--green)/50 hover:shadow-(--glow-green) transition-all"
												>
													<item.Icon className="w-5 h-5 text-(--text-secondary) group-hover/social:text-(--green) transition-colors" />
												</a>
											)}
										</motion.div>
									))}
								</div>
							</div>
						</motion.div>

						{/* Community */}
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.5, delay: 0.2 }}
							className="group"
						>
							<div className="p-6 h-full rounded-2xl bg-(--glass-bg) border border-(--border) backdrop-blur-sm hover:border-(--green)/30 transition-all">
								<h4 className="text-sm font-bold text-(--green) uppercase tracking-wider mb-5 flex items-center gap-2">
									<span className="w-1.5 h-1.5 rounded-full bg-(--green) animate-pulse" />
									Community
								</h4>
								<div className="flex items-center gap-3">
									{[
										{
											Icon: TelegramIcon,
											href: "#",
											label: "Telegram",
										},
										{ Icon: DiscordIcon, href: "#", label: "Discord" },
										{ Icon: XIcon, href: "#", label: "X" },
									].map((item, idx) => (
										<motion.div
											key={idx}
											whileHover={{ scale: 1.1, y: -2 }}
											whileTap={{ scale: 0.95 }}
											transition={{
												type: "spring",
												stiffness: 400,
												damping: 17,
											}}
										>
											<a
												href={item.href}
												aria-label={item.label}
												className="group/social w-11 h-11 rounded-xl bg-linear-to-br from-(--bg-tertiary) to-(--bg-secondary) border border-(--border) flex items-center justify-center hover:border-(--green)/50 hover:shadow-(--glow-green) transition-all"
											>
												<div className="w-5 h-5 text-(--text-secondary) group-hover/social:text-(--green) transition-colors">
													<item.Icon />
												</div>
											</a>
										</motion.div>
									))}
								</div>
							</div>
						</motion.div>

						{/* Legal */}
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.5, delay: 0.3 }}
							className="group"
						>
							<div className="p-6 h-full rounded-2xl bg-(--glass-bg) border border-(--border) backdrop-blur-sm hover:border-(--green)/30 transition-all">
								<h4 className="text-sm font-bold text-(--green) uppercase tracking-wider mb-5 flex items-center gap-2">
									<span className="w-1.5 h-1.5 rounded-full bg-(--green) animate-pulse" />
									Legal
								</h4>
								<div className="flex items-center gap-3">
									{[
										{ Icon: Shield, to: "/terms", label: "Terms of Use" },
										{
											Icon: Lock,
											to: "/privacy",
											label: "Privacy Policy",
										},
									].map((item, idx) => (
										<motion.div
											key={idx}
											whileHover={{ scale: 1.1, y: -2 }}
											whileTap={{ scale: 0.95 }}
											transition={{
												type: "spring",
												stiffness: 400,
												damping: 17,
											}}
										>
											<Link
												to={item.to}
												aria-label={item.label}
												className="group/social w-11 h-11 rounded-xl bg-linear-to-br from-(--bg-tertiary) to-(--bg-secondary) border border-(--border) flex items-center justify-center hover:border-(--green)/50 hover:shadow-(--glow-green) transition-all"
											>
												<item.Icon className="w-5 h-5 text-(--text-secondary) group-hover/social:text-(--green) transition-colors" />
											</Link>
										</motion.div>
									))}
								</div>
							</div>
						</motion.div>
					</div>

					{/* Bottom Bar */}
					<div className="pt-8 border-t border-(--border)/50 text-center">
						<motion.p
							initial={{ opacity: 0 }}
							whileInView={{ opacity: 1 }}
							viewport={{ once: true }}
							className="text-sm text-(--text-secondary)"
						>
							© {new Date().getFullYear()} Herald. All rights reserved.
						</motion.p>
					</div>
				</div>
			</div>
		</motion.footer>
	);
}
