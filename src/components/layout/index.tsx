import { useHeraldWebSocket } from "@/hooks/useHeraldWebSocket";
import Header from "./header";
import Footer from "./footer";

export default function Layout({ children }: { children: React.ReactNode }) {
	useHeraldWebSocket();

	return (
		<div className="flex flex-col min-h-screen animated-bg">
			<Header />
			<main className="flex-1">{children}</main>
			<Footer />
		</div>
	);
}
