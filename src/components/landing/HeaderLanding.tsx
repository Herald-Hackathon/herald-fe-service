import { ROUTES } from "@/configs";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { useUiStore } from "@/stores/uiStore";
import { cn } from "@/utils/cn";
import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router";

export default function HeaderLanding() {
	const { theme, toggleTheme } = useUiStore();
	const [scrolled, setScrolled] = useState(false);

	const activeId = useScrollSpy(["[id='features']", "[id='how-it-works']"], {
		rootMargin: "0% 0% -30% 0%",
	});

	const handleClickNavigation = (id: string) => {
		const element = document.getElementById(id);
		console.log("element: ", element);

		if (element) {
			element.scrollIntoView({ behavior: "smooth", block: "start" });
		}
	};

	useEffect(() => {
		const handleScroll = () => {
			setScrolled(window.scrollY > 30);
		};
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	return (
		<header
			className={cn(
				"flex fixed w-full top-0 z-50 items-center justify-between gap-4 px-4 py-3 bg-transparent border-b border-transparent transition-all",
				scrolled && "backdrop-blur-md bg-(--bg-secondary)/80 border-(--border)",
			)}
		>
			<div className="flex items-center gap-6">
				<Link to={ROUTES.LANDING}>
					<motion.img
						src="/images/logo.png"
						alt="Herald"
						className="h-8"
						whileHover={{ scale: 1.05 }}
						transition={{ type: "spring", stiffness: 400, damping: 17 }}
					/>
				</Link>
				<div className="flex items-center gap-3">
					<div
						className={cn(
							"flex items-center justify-center rounded-md hover:bg-(--bg-tertiary) font-medium text-(--text-secondary) transition-colors px-3.5 py-2 hover:text-(--accent) cursor-pointer",
							activeId === "how-it-works" &&
								"bg-(--bg-tertiary) text-(--accent)",
						)}
						onClick={() => handleClickNavigation("how-it-works")}
					>
						<span className="text-base">How It Works</span>
					</div>
					<div
						className={cn(
							"flex items-center justify-center rounded-md hover:bg-(--bg-tertiary) font-medium text-(--text-secondary) transition-colors px-3.5 py-2 hover:text-(--accent) cursor-pointer",
							activeId === "features" && "bg-(--bg-tertiary) text-(--accent)",
						)}
						onClick={() => handleClickNavigation("features")}
					>
						<span className="text-base">Features</span>
					</div>
					<div className="group flex items-center justify-center rounded-md hover:bg-(--bg-tertiary) font-medium transition-colors px-3.5 py-2 cursor-pointer">
						<span className="text-base text-(--text-secondary) group-hover:text-(--accent)">
							Docs
						</span>
					</div>
				</div>
			</div>

			<div className="flex items-center gap-4">
				{/* <InteractiveHoverButton>Launch App</InteractiveHoverButton> */}
				<motion.button
					type="button"
					onClick={toggleTheme}
					whileHover={{ scale: 1.1 }}
					whileTap={{ scale: 0.9 }}
					transition={{ type: "spring", stiffness: 400, damping: 17 }}
					className="p-2 rounded-lg text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--bg-tertiary) transition-colors cursor-pointer"
					title={
						theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
					}
				>
					{theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
				</motion.button>
			</div>
		</header>
	);
}
