import { useUiStore } from "@/stores/uiStore";
import { useEffect, useState } from "react";

export default function AnimatedBackground() {
	const [scrollY, setScrollY] = useState(0);
	const { theme } = useUiStore();

	// Pre-calculate particle positions only once on mount
	const [particles] = useState(() => {
		const maxCount = 35; // Max of dark (35) and light (25)
		return Array.from({ length: maxCount }, (_, i) => ({
			id: i,
			left: Math.random() * 100,
			top: Math.random() * 100,
			opacityDark: Math.random() * 0.4,
			opacityLight: Math.random() * 0.3,
			duration: 5 + Math.random() * 10,
			delay: Math.random() * 5,
		}));
	});

	useEffect(() => {
		const handleScroll = () => setScrollY(window.scrollY);
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	return (
		<div className="fixed inset-0 overflow-hidden pointer-events-none">
			{/* Light mode base gradient */}
			{theme === "light" && (
				<div
					className="absolute inset-0"
					style={{
						background:
							"linear-gradient(135deg, #fef8f3 0%, #f0fdf4 50%, #f0f9ff 100%)",
					}}
				/>
			)}

			{/* Animated Grid Pattern */}
			<div
				className="absolute inset-0"
				style={{
					backgroundImage:
						theme === "dark"
							? `linear-gradient(to right, var(--green) 1px, transparent 1px),
							   linear-gradient(to bottom, var(--green) 1px, transparent 1px)`
							: `linear-gradient(to right, rgba(5, 150, 105, 0.15) 1px, transparent 1px),
							   linear-gradient(to bottom, rgba(5, 150, 105, 0.15) 1px, transparent 1px)`,
					backgroundSize: "80px 80px",
					opacity: theme === "dark" ? 0.015 : 0.06,
					animation: "gridMove 20s linear infinite",
				}}
			/>

			{/* Glowing Orbs - completely different for light mode */}
			{theme === "dark" ? (
				<>
					{/* Core orbs - larger */}
					<div
						className="absolute top-[10%] right-[15%] w-[500px] h-[500px] rounded-full blur-[100px]"
						style={{
							background:
								"radial-gradient(circle, var(--green) 0%, transparent 70%)",
							opacity: 0.25,
							transform: `translateY(${scrollY * 0.3}px)`,
							animation: "float 8s ease-in-out infinite",
						}}
					/>
					<div
						className="absolute top-[40%] left-[10%] w-[450px] h-[450px] rounded-full blur-[100px]"
						style={{
							background:
								"radial-gradient(circle, #6366f1 0%, transparent 70%)",
							opacity: 0.2,
							transform: `translateY(${-scrollY * 0.2}px)`,
							animation: "float 10s ease-in-out infinite 2s",
						}}
					/>
					<div
						className="absolute bottom-[20%] right-[25%] w-[400px] h-[400px] rounded-full blur-[100px]"
						style={{
							background:
								"radial-gradient(circle, #8b5cf6 0%, transparent 70%)",
							opacity: 0.18,
							transform: `translateY(${scrollY * 0.15}px)`,
							animation: "float 12s ease-in-out infinite 4s",
						}}
					/>

					{/* Additional colorful orbs */}
					<div
						className="absolute top-[60%] right-[5%] w-[350px] h-[350px] rounded-full blur-[80px]"
						style={{
							background:
								"radial-gradient(circle, #06b6d4 0%, transparent 70%)",
							opacity: 0.15,
							transform: `translateY(${-scrollY * 0.25}px)`,
							animation: "float 9s ease-in-out infinite 1s",
						}}
					/>
					<div
						className="absolute top-[25%] left-[25%] w-[320px] h-[320px] rounded-full blur-[90px]"
						style={{
							background:
								"radial-gradient(circle, #ec4899 0%, transparent 70%)",
							opacity: 0.14,
							transform: `translateY(${scrollY * 0.22}px)`,
							animation: "float 11s ease-in-out infinite 3s",
						}}
					/>
					<div
						className="absolute bottom-[35%] left-[20%] w-[300px] h-[300px] rounded-full blur-[85px]"
						style={{
							background:
								"radial-gradient(circle, #f59e0b 0%, transparent 70%)",
							opacity: 0.13,
							transform: `translateY(${-scrollY * 0.18}px)`,
							animation: "float 13s ease-in-out infinite 5s",
						}}
					/>
					<div
						className="absolute top-[50%] right-[40%] w-[280px] h-[280px] rounded-full blur-[75px]"
						style={{
							background:
								"radial-gradient(circle, #14b8a6 0%, transparent 70%)",
							opacity: 0.12,
							transform: `translateY(${scrollY * 0.28}px)`,
							animation: "float 10s ease-in-out infinite 2.5s",
						}}
					/>
					<div
						className="absolute bottom-[10%] right-[10%] w-[260px] h-[260px] rounded-full blur-[70px]"
						style={{
							background:
								"radial-gradient(circle, #f43f5e 0%, transparent 70%)",
							opacity: 0.11,
							transform: `translateY(${-scrollY * 0.15}px)`,
							animation: "float 14s ease-in-out infinite 6s",
						}}
					/>
					<div
						className="absolute top-[15%] left-[45%] w-[240px] h-[240px] rounded-full blur-[65px]"
						style={{
							background:
								"radial-gradient(circle, #a855f7 0%, transparent 70%)",
							opacity: 0.1,
							transform: `translateY(${scrollY * 0.12}px)`,
							animation: "float 12s ease-in-out infinite 4.5s",
						}}
					/>
					<div
						className="absolute bottom-[45%] left-[5%] w-[220px] h-[220px] rounded-full blur-[60px]"
						style={{
							background:
								"radial-gradient(circle, #eab308 0%, transparent 70%)",
							opacity: 0.09,
							transform: `translateY(${-scrollY * 0.21}px)`,
							animation: "float 15s ease-in-out infinite 7s",
						}}
					/>

					<div
						className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
						style={{
							background:
								"radial-gradient(circle, var(--green) 0%, transparent 60%)",
							opacity: 0.06,
						}}
					/>
				</>
			) : (
				<>
					{/* Light mode - vibrant colorful orbs */}
					<div
						className="absolute top-[15%] right-[10%] w-[600px] h-[600px] rounded-full blur-[120px]"
						style={{
							background:
								"radial-gradient(circle, rgba(16, 185, 129, 0.3) 0%, rgba(16, 185, 129, 0) 70%)",
							transform: `translateY(${scrollY * 0.3}px)`,
							animation: "float 8s ease-in-out infinite",
						}}
					/>
					<div
						className="absolute top-[35%] left-[5%] w-[500px] h-[500px] rounded-full blur-[120px]"
						style={{
							background:
								"radial-gradient(circle, rgba(99, 102, 241, 0.25) 0%, rgba(99, 102, 241, 0) 70%)",
							transform: `translateY(${-scrollY * 0.2}px)`,
							animation: "float 10s ease-in-out infinite 2s",
						}}
					/>
					<div
						className="absolute bottom-[15%] right-[20%] w-[450px] h-[450px] rounded-full blur-[120px]"
						style={{
							background:
								"radial-gradient(circle, rgba(168, 85, 247, 0.22) 0%, rgba(168, 85, 247, 0) 70%)",
							transform: `translateY(${scrollY * 0.15}px)`,
							animation: "float 12s ease-in-out infinite 4s",
						}}
					/>

					{/* Additional vibrant orbs for light mode */}
					<div
						className="absolute top-[55%] right-[8%] w-[420px] h-[420px] rounded-full blur-[110px]"
						style={{
							background:
								"radial-gradient(circle, rgba(236, 72, 153, 0.2) 0%, rgba(236, 72, 153, 0) 70%)",
							transform: `translateY(${-scrollY * 0.25}px)`,
							animation: "float 9s ease-in-out infinite 1s",
						}}
					/>
					<div
						className="absolute bottom-[30%] left-[15%] w-[480px] h-[480px] rounded-full blur-[115px]"
						style={{
							background:
								"radial-gradient(circle, rgba(251, 146, 60, 0.2) 0%, rgba(251, 146, 60, 0) 70%)",
							transform: `translateY(${scrollY * 0.18}px)`,
							animation: "float 11s ease-in-out infinite 3s",
						}}
					/>
					<div
						className="absolute top-[25%] left-[30%] w-[360px] h-[360px] rounded-full blur-[100px]"
						style={{
							background:
								"radial-gradient(circle, rgba(6, 182, 212, 0.18) 0%, rgba(6, 182, 212, 0) 70%)",
							transform: `translateY(${-scrollY * 0.22}px)`,
							animation: "float 13s ease-in-out infinite 5s",
						}}
					/>
					<div
						className="absolute bottom-[40%] right-[35%] w-[340px] h-[340px] rounded-full blur-[95px]"
						style={{
							background:
								"radial-gradient(circle, rgba(244, 63, 94, 0.17) 0%, rgba(244, 63, 94, 0) 70%)",
							transform: `translateY(${scrollY * 0.16}px)`,
							animation: "float 10s ease-in-out infinite 2.5s",
						}}
					/>
					<div
						className="absolute top-[45%] right-[5%] w-[320px] h-[320px] rounded-full blur-[90px]"
						style={{
							background:
								"radial-gradient(circle, rgba(234, 179, 8, 0.16) 0%, rgba(234, 179, 8, 0) 70%)",
							transform: `translateY(${-scrollY * 0.19}px)`,
							animation: "float 14s ease-in-out infinite 6s",
						}}
					/>
					<div
						className="absolute bottom-[25%] left-[40%] w-[300px] h-[300px] rounded-full blur-[85px]"
						style={{
							background:
								"radial-gradient(circle, rgba(20, 184, 166, 0.15) 0%, rgba(20, 184, 166, 0) 70%)",
							transform: `translateY(${scrollY * 0.14}px)`,
							animation: "float 12s ease-in-out infinite 4.5s",
						}}
					/>
					<div
						className="absolute top-[65%] left-[25%] w-[280px] h-[280px] rounded-full blur-[80px]"
						style={{
							background:
								"radial-gradient(circle, rgba(139, 92, 246, 0.14) 0%, rgba(139, 92, 246, 0) 70%)",
							transform: `translateY(${-scrollY * 0.17}px)`,
							animation: "float 15s ease-in-out infinite 7s",
						}}
					/>

					{/* Light rays effect for light mode - more rays */}
					<div
						className="absolute top-0 left-1/4 w-[2px] h-[400px] blur-sm"
						style={{
							background:
								"linear-gradient(to bottom, rgba(16, 185, 129, 0.2) 0%, transparent 100%)",
							transform: "rotate(15deg)",
							animation: "fadeInOut 6s ease-in-out infinite",
						}}
					/>
					<div
						className="absolute top-0 right-1/3 w-[2px] h-[350px] blur-sm"
						style={{
							background:
								"linear-gradient(to bottom, rgba(99, 102, 241, 0.18) 0%, transparent 100%)",
							transform: "rotate(-12deg)",
							animation: "fadeInOut 7s ease-in-out infinite 2s",
						}}
					/>
					<div
						className="absolute top-0 left-1/2 w-[2px] h-[380px] blur-sm"
						style={{
							background:
								"linear-gradient(to bottom, rgba(236, 72, 153, 0.16) 0%, transparent 100%)",
							transform: "rotate(8deg)",
							animation: "fadeInOut 8s ease-in-out infinite 4s",
						}}
					/>
					<div
						className="absolute top-0 right-1/5 w-[2px] h-[320px] blur-sm"
						style={{
							background:
								"linear-gradient(to bottom, rgba(251, 146, 60, 0.15) 0%, transparent 100%)",
							transform: "rotate(-18deg)",
							animation: "fadeInOut 9s ease-in-out infinite 3s",
						}}
					/>
					<div
						className="absolute top-0 left-2/3 w-[2px] h-[360px] blur-sm"
						style={{
							background:
								"linear-gradient(to bottom, rgba(6, 182, 212, 0.14) 0%, transparent 100%)",
							transform: "rotate(20deg)",
							animation: "fadeInOut 7.5s ease-in-out infinite 1s",
						}}
					/>
				</>
			)}

			{/* Animated Particles */}
			<div className="absolute inset-0">
				{particles.slice(0, theme === "dark" ? 35 : 25).map((particle) => (
					<div
						key={particle.id}
						className="absolute w-1 h-1 rounded-full"
						style={{
							background:
								theme === "dark" ? "var(--green)" : "rgba(5, 150, 105, 0.6)",
							left: `${particle.left}%`,
							top: `${particle.top}%`,
							opacity:
								theme === "dark" ? particle.opacityDark : particle.opacityLight,
							animation: `particle ${particle.duration}s linear infinite`,
							animationDelay: `${particle.delay}s`,
						}}
					/>
				))}
			</div>

			{/* Shimmer effect for light mode */}
			{theme === "light" && (
				<div
					className="absolute inset-0"
					style={{
						background:
							"linear-gradient(110deg, transparent 40%, rgba(255, 255, 255, 0.6) 50%, transparent 60%)",
						backgroundSize: "200% 100%",
						animation: "shimmer 10s ease-in-out infinite",
					}}
				/>
			)}
		</div>
	);
}
