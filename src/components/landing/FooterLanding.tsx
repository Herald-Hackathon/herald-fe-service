import type { SVGProps } from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";
import { Rocket, FileText, FileCode, Shield, Lock } from "lucide-react";
import { ROUTES } from "@/configs";

const XIcon = (props: SVGProps<SVGSVGElement>) => (
	<svg
		width="20"
		height="20"
		xmlns="http://www.w3.org/2000/svg"
		viewBox="0 0 512 512"
		{...props}
	>
		<path
			fill="currentColor"
			d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"
		></path>
	</svg>
);

const FacebookIcon = (props: SVGProps<SVGSVGElement>) => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		width="20"
		height="20"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
		{...props}
	>
		<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
	</svg>
);

const LinkedinIcon = (props: SVGProps<SVGSVGElement>) => (
	<svg
		width="20"
		height="20"
		xmlns="http://www.w3.org/2000/svg"
		viewBox="0 0 448 512"
		{...props}
	>
		<path
			fill="currentColor"
			d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z"
		></path>
	</svg>
);

const GithubIcon = (props: SVGProps<SVGSVGElement>) => (
	<svg
		width="20"
		height="20"
		xmlns="http://www.w3.org/2000/svg"
		viewBox="0 0 496 512"
		{...props}
	>
		<path
			fill="currentColor"
			d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3 .3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5 .3-6.2 2.3zm44.2-1.7c-2.9 .7-4.9 2.6-4.6 4.9 .3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3 .7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3 .3 2.9 2.3 3.9 1.6 1 3.6 .7 4.3-.7 .7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3 .7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3 .7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"
		></path>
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
											Icon: FacebookIcon,
											href: "https://www.facebook.com/varmeta.techcompany",
											label: "Facebook",
										},
										{ Icon: XIcon, href: "https://x.com/var_meta", label: "X" },
										{
											Icon: LinkedinIcon,
											href: "https://www.linkedin.com/company/var-meta/",
											label: "LinkedIn",
										},
										{
											Icon: GithubIcon,
											href: "https://github.com/VAR-META-Tech",
											label: "GitHub",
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
											<a
												href={item.href}
												target="_blank"
												rel="noopener noreferrer"
												aria-label={item.label}
												className="group/social w-11 h-11 rounded-xl bg-linear-to-br from-(--bg-tertiary) to-(--bg-secondary) border border-(--border) flex items-center justify-center hover:border-(--green)/50 hover:shadow-(--glow-green) transition-all"
											>
												<item.Icon className="w-5 h-5 text-(--text-secondary) group-hover/social:text-(--green) transition-colors" />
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
