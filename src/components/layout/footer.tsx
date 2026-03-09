import { Link } from "react-router";

export default function Footer() {
	return (
		<footer className="border-t border-[rgba(0,176,124,0.1)] bg-(--bg-secondary)">
			<div className="mx-auto px-4 flex items-center h-15 md:h-13.75">
				<div className="flex flex-1 flex-col md:flex-row justify-between items-center">
					<div className="text-(--text-secondary) font-medium text-sm">
						© {new Date().getFullYear()} Herald. All rights reserved.
					</div>

					<div className="flex gap-4 text-sm">
						<Link
							to="/privacy"
							className="text-(--text-secondary) font-medium hover:text-(--text-primary) transition-colors"
						>
							Privacy Policy
						</Link>
						<Link
							to="/terms"
							className="text-(--text-secondary) font-medium hover:text-(--text-primary) transition-colors"
						>
							Terms of Service
						</Link>
					</div>
				</div>
			</div>
		</footer>
	);
}
