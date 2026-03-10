import HeaderLanding from "@/components/landing/HeaderLanding";
import AnimatedBackground from "@/components/landing/AnimatedBackground";
import HeroSection from "@/components/landing/HeroSection";
import HowItWorksSection from "@/components/landing/HowItWorksSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import RoadmapSection from "@/components/landing/RoadmapSection";
import FooterLanding from "@/components/landing/FooterLanding";

export default function LandingPage() {
	return (
		<div className="min-h-screen bg-(--bg-primary) text-(--text-primary)">
			{/* Animated Background */}
			<AnimatedBackground />

			{/* Header */}
			<HeaderLanding />

			{/* HERO SECTION */}
			<HeroSection />

			{/* HOW IT WORKS SECTION */}
			<HowItWorksSection />

			{/* KEY FEATURES SECTION */}
			<FeaturesSection />

			{/* ROADMAP SECTION */}
			<RoadmapSection />

			{/* FOOTER */}
			<FooterLanding />
		</div>
	);
}
