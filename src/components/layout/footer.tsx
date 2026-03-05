import { Link } from "react-router";

export default function Footer() {
	return (
		<footer className="border-t border-(--border) bg-(--bg-secondary)">
			<div className="mx-auto px-4 flex items-center h-15 md:h-13.75">
				<div className="flex flex-1 flex-col md:flex-row justify-between items-center">
					{/* <Link to="/" className="mb-4 md:mb-0">
						<div className="flex items-center gap-4">
							<img src="/images/logo.png" alt="Herald" className="h-8" />
						</div>
					</Link> */}

					<div className="text-(--text-secondary) font-medium text-sm">
						© {new Date().getFullYear()} Herald. All rights reserved.
					</div>

					<div className="flex gap-3 text-sm">
						<Link
							to="/privacy"
							className="text-(--text-secondary) font-medium hover:text-(--green) transition-colors"
						>
							Privacy Policy
						</Link>
						<Link
							to="/terms"
							className="text-(--text-secondary) font-medium hover:text-(--green) transition-colors"
						>
							Terms of Service
						</Link>
					</div>
				</div>
			</div>
		</footer>
	);
}
