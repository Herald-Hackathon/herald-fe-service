import { motion } from "framer-motion";
import { useUiStore } from "@/stores/uiStore";
import { AuroraText } from "@/components/ui/AuroraText";
import { InteractiveHoverButton } from "@/components/ui/InteractiveHoverButton";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router";
import { cn } from "@/utils/cn";
import { ROUTES } from "@/configs";

export default function HeroSection() {
	const { theme } = useUiStore();

	const handleScrollDown = () => {
		const howItWorksSection = document.getElementById("how-it-works");
		if (howItWorksSection) {
			howItWorksSection.scrollIntoView({ behavior: "smooth" });
		}
	};

	return (
		<motion.section
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.8, ease: "easeOut" }}
			className="relative z-10 px-10 pt-13.75 w-full pb-20 min-h-dvh flex items-center justify-start overflow-hidden"
		>
			{/* Background with skew and overlay */}
			<div className="absolute inset-0 -z-10 overflow-hidden">
				{/* Skewed image at bottom right */}
				<div
					className="absolute rounded-4xl -bottom-10 -right-20 w-full h-full"
					style={{
						backgroundImage:
							theme === "dark"
								? "url(/images/overview-bg.png)"
								: "url(/images/overview-bg-light.png)",
						backgroundSize: "cover",
						backgroundRepeat: "no-repeat",
						willChange: "transform",
						transform:
							"translate3d(40%, 0px, 0px) scale3d(0.8, 0.8, 1) rotateX(15deg) rotateY(-9deg) rotateZ(3deg) skew(0deg, 0deg)",
						transformStyle: "preserve-3d",
					}}
				>
					<div
						className="absolute inset-0 rounded-4xl blur-md"
						style={{
							background:
								theme === "dark"
									? "linear-gradient(to bottom right, rgba(19, 18, 22, 0.6) 0%, rgba(19, 18, 22, 0.4) 40%, rgba(19, 18, 22, 0.2) 70%, transparent 100%)"
									: "linear-gradient(to bottom right, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.2) 40%, rgba(255, 255, 255, 0.1) 70%, transparent 100%)",
						}}
					/>
				</div>
			</div>

			<div className="max-w-7xl xl:ml-30 2xl:ml-50">
				<motion.h1
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 0.2 }}
					className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 leading-tight"
				>
					{theme === "dark" ? (
						<span className="bg-linear-to-r from-white via-white to-(--text-secondary) bg-clip-text text-transparent">
							Trade with Edge
						</span>
					) : (
						<span className="bg-linear-to-r from-slate-700 via-slate-800 to-slate-900 bg-clip-text text-transparent">
							Trade with Edge
						</span>
					)}
					<br />
					<AuroraText
						colors={[
							"var(--red-bright)",
							"var(--text-primary)",
							"var(--green)",
						]}
						speed={2}
					>
						Leverage on Hedera
					</AuroraText>
				</motion.h1>

				<motion.p
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 0.4 }}
					className={cn(
						"text-base md:text-xl text-(--text-primary) md:mb-4 max-w-3xl leading-relaxed text-shadow-lg",
						theme === "dark" && "text-shadow-white/30",
					)}
				>
					Amplify your trading power on Hedera with flash-powered leverage
					trading.
				</motion.p>
				<motion.p
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, delay: 0.5 }}
					className={cn(
						"text-lg md:text-xl text-(--text-primary) mb-12 max-w-xl md:max-w-3xl leading-relaxed text-shadow-lg",
						theme === "dark" && "text-shadow-white/30",
					)}
				>
					Open leveraged positions in seconds - no intermediaries, no
					custodians.
				</motion.p>

				<motion.div
					initial={{ opacity: 0, scale: 0.9 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 0.5, delay: 0.6 }}
					className="flex items-center"
				>
					<Link to={ROUTES.APP}>
						<InteractiveHoverButton className="text-lg" iconClassName="size-5">
							<span className="flex items-center gap-2">Launch App</span>
						</InteractiveHoverButton>
					</Link>
				</motion.div>
			</div>

			<div
				className="absolute bottom-20 left-0 w-full flex flex-col items-center cursor-pointer"
				onClick={handleScrollDown}
			>
				<motion.div
					animate={{
						opacity: [0.4, 1, 0.4],
						y: [0, 8, 0],
					}}
					transition={{
						duration: 1.2,
						repeat: Infinity,
						ease: "easeInOut",
						times: [0, 0.5, 1],
					}}
				>
					<ChevronDown
						size={38}
						className="text-(--text-primary)"
						strokeWidth={2.5}
					/>
				</motion.div>
				<motion.div
					className="-mt-5"
					animate={{
						opacity: [0.4, 1, 0.4],
						y: [0, 8, 0],
					}}
					transition={{
						duration: 1.2,
						repeat: Infinity,
						ease: "easeInOut",
						times: [0, 0.5, 1],
						delay: 0.15,
					}}
				>
					<ChevronDown
						size={38}
						className="text-(--text-primary)"
						strokeWidth={2.5}
					/>
				</motion.div>
				<motion.div
					className="-mt-5"
					animate={{
						opacity: [0.4, 1, 0.4],
						y: [0, 8, 0],
					}}
					transition={{
						duration: 1.2,
						repeat: Infinity,
						ease: "easeInOut",
						times: [0, 0.5, 1],
						delay: 0.3,
					}}
				>
					<ChevronDown
						size={38}
						className="text-(--text-primary)"
						strokeWidth={2.5}
					/>
				</motion.div>
			</div>
		</motion.section>
	);
}
