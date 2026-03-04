export default function PrivacyPolicyPage() {
	return (
		<div className="container mx-auto px-4 py-12">
			<h1 className="text-4xl font-bold mb-8 text-(--text-primary)">
				Privacy Policy
			</h1>

			<div className="space-y-6 text-(--text-primary)">
				<section>
					<p className="text-sm text-gray-400 mb-6">
						Last Updated: March 4, 2026
					</p>
					<p className="mb-4">
						Herald is committed to protecting your privacy. This Privacy Policy
						explains how we collect, use, and safeguard your information when
						you use our decentralized leveraged trading platform on the Hedera
						network.
					</p>
				</section>

				<section>
					<h2 className="text-2xl font-semibold mb-4 text-(--text-primary)">
						1. Information We Collect
					</h2>

					<h3 className="text-xl font-semibold mb-3 text-(--text-primary)">
						1.1 Blockchain Data
					</h3>
					<p className="mb-3">When you interact with Herald, we may collect:</p>
					<ul className="list-disc list-inside space-y-2 ml-4">
						<li>Your Hedera wallet address</li>
						<li>Transaction history and trading activity</li>
						<li>Position data (open/close times, leverage, profit/loss)</li>
						<li>Smart contract interactions</li>
					</ul>

					<h3 className="text-xl font-semibold mb-3 mt-4 text-(--text-primary)">
						1.2 Technical Information
					</h3>
					<p className="mb-3">We automatically collect:</p>
					<ul className="list-disc list-inside space-y-2 ml-4">
						<li>IP address and geographic location</li>
						<li>Browser type and version</li>
						<li>Device information</li>
						<li>Access times and page views</li>
						<li>Referring website addresses</li>
					</ul>

					<h3 className="text-xl font-semibold mb-3 mt-4 text-(--text-primary)">
						1.3 Usage Data
					</h3>
					<ul className="list-disc list-inside space-y-2 ml-4">
						<li>Trading pairs and assets you view</li>
						<li>Features and tools you use</li>
						<li>Time spent on the platform</li>
						<li>Error logs and performance data</li>
					</ul>
				</section>

				<section>
					<h2 className="text-2xl font-semibold mb-4 text-(--text-primary)">
						2. How We Use Your Information
					</h2>
					<p className="mb-3">We use collected information to:</p>
					<ul className="list-disc list-inside space-y-2 ml-4">
						<li>Provide and maintain our trading platform</li>
						<li>Process your transactions on the Hedera network</li>
						<li>Display your trading positions and history</li>
						<li>Improve platform performance and user experience</li>
						<li>Detect and prevent fraud or security issues</li>
						<li>Comply with legal obligations and regulations</li>
						<li>Analyze platform usage and trading patterns</li>
						<li>Provide customer support</li>
					</ul>
				</section>

				<section>
					<h2 className="text-2xl font-semibold mb-4 text-(--text-primary)">
						3. Blockchain Transparency
					</h2>
					<p className="mb-3">
						<strong className="text-blue-400">Important:</strong> Herald
						operates on the Hedera public blockchain. You acknowledge that:
					</p>
					<ul className="list-disc list-inside space-y-2 ml-4">
						<li>All transactions are publicly visible on the Hedera network</li>
						<li>
							Your wallet address and trading activity are permanently recorded
							on-chain
						</li>
						<li>Blockchain data cannot be deleted or modified</li>
						<li>
							Anyone can view transaction history associated with your wallet
							address
						</li>
					</ul>
				</section>

				<section>
					<h2 className="text-2xl font-semibold mb-4 text-(--text-primary)">
						4. Data Sharing and Disclosure
					</h2>

					<h3 className="text-xl font-semibold mb-3 text-(--text-primary)">
						4.1 We Do Not Sell Your Data
					</h3>
					<p className="mb-3">
						Herald does not sell, rent, or trade your personal information to
						third parties.
					</p>

					<h3 className="text-xl font-semibold mb-3 text-(--text-primary)">
						4.2 Service Providers
					</h3>
					<p className="mb-3">We may share data with:</p>
					<ul className="list-disc list-inside space-y-2 ml-4">
						<li>Hedera network for transaction processing</li>
						<li>Cloud hosting providers for platform infrastructure</li>
						<li>Analytics services to improve user experience</li>
						<li>Security services to protect against threats</li>
					</ul>

					<h3 className="text-xl font-semibold mb-3 mt-4 text-(--text-primary)">
						4.3 Legal Requirements
					</h3>
					<p>
						We may disclose information if required by law, regulation, legal
						process, or governmental request, or to protect rights, property, or
						safety.
					</p>
				</section>

				<section>
					<h2 className="text-2xl font-semibold mb-4 text-(--text-primary)">
						5. Cookies and Tracking Technologies
					</h2>
					<p className="mb-3">
						We use cookies and similar tracking technologies to enhance your
						experience:
					</p>
					<ul className="list-disc list-inside space-y-2 ml-4">
						<li>
							<strong>Essential Cookies:</strong> Required for platform
							functionality
						</li>
						<li>
							<strong>Analytics Cookies:</strong> Help us understand how users
							interact with the platform
						</li>
						<li>
							<strong>Preference Cookies:</strong> Remember your settings and
							preferences
						</li>
					</ul>
					<p className="mt-3">
						You can control cookies through your browser settings, but disabling
						them may limit platform functionality.
					</p>
				</section>

				<section>
					<h2 className="text-2xl font-semibold mb-4 text-(--text-primary)">
						6. Data Security
					</h2>
					<p className="mb-3">
						We implement security measures to protect your information:
					</p>
					<ul className="list-disc list-inside space-y-2 ml-4">
						<li>Encryption of data in transit and at rest</li>
						<li>Regular security audits and assessments</li>
						<li>Access controls and authentication</li>
						<li>Monitoring for suspicious activity</li>
					</ul>
					<p className="mt-3 text-yellow-400">
						However, no method of transmission over the internet is 100% secure.
						You are responsible for securing your wallet and private keys.
					</p>
				</section>

				<section>
					<h2 className="text-2xl font-semibold mb-4 text-(--text-primary)">
						7. Data Retention
					</h2>
					<p>
						We retain your information for as long as necessary to provide our
						services and comply with legal obligations. Note that blockchain
						data is permanent and cannot be deleted.
					</p>
				</section>

				<section>
					<h2 className="text-2xl font-semibold mb-4 text-(--text-primary)">
						8. Your Privacy Rights
					</h2>
					<p className="mb-3">
						Depending on your jurisdiction, you may have rights to:
					</p>
					<ul className="list-disc list-inside space-y-2 ml-4">
						<li>Access the personal information we hold about you</li>
						<li>Request correction of inaccurate data</li>
						<li>
							Request deletion of your data (subject to legal and blockchain
							limitations)
						</li>
						<li>Opt-out of certain data processing activities</li>
						<li>Export your data in a portable format</li>
					</ul>
					<p className="mt-3">
						To exercise these rights, please contact us through our official
						channels.
					</p>
				</section>

				<section>
					<h2 className="text-2xl font-semibold mb-4 text-(--text-primary)">
						9. Third-Party Links
					</h2>
					<p>
						Our platform may contain links to third-party services (e.g., wallet
						providers, price data sources). We are not responsible for the
						privacy practices of these external sites. Please review their
						privacy policies separately.
					</p>
				</section>

				<section>
					<h2 className="text-2xl font-semibold mb-4 text-(--text-primary)">
						10. International Data Transfers
					</h2>
					<p>
						Your information may be transferred to and processed in countries
						other than your own. We ensure appropriate safeguards are in place
						to protect your data in accordance with this Privacy Policy.
					</p>
				</section>

				<section>
					<h2 className="text-2xl font-semibold mb-4 text-(--text-primary)">
						11. Children's Privacy
					</h2>
					<p>
						Herald is not intended for users under 18 years of age. We do not
						knowingly collect information from children. If we become aware of
						such collection, we will take steps to delete the information.
					</p>
				</section>

				<section>
					<h2 className="text-2xl font-semibold mb-4 text-(--text-primary)">
						12. Changes to This Privacy Policy
					</h2>
					<p>
						We may update this Privacy Policy from time to time. We will notify
						you of significant changes by posting the new policy on this page
						and updating the "Last Updated" date. Continued use of Herald after
						changes constitutes acceptance.
					</p>
				</section>

				<section>
					<h2 className="text-2xl font-semibold mb-4 text-(--text-primary)">
						13. Contact Us
					</h2>
					<p className="mb-3">
						If you have questions or concerns about this Privacy Policy, please
						contact us through:
					</p>
					<ul className="list-disc list-inside space-y-2 ml-4">
						<li>Our official website</li>
						<li>Community channels</li>
						<li>Support email (if provided)</li>
					</ul>
				</section>

				<div className="border-t border-(--border) pt-6 mt-8">
					<p className="text-sm text-(--text-secondary)">
						By using Herald, you acknowledge that you have read and understood
						this Privacy Policy and consent to the collection and use of your
						information as described herein.
					</p>
				</div>
			</div>
		</div>
	);
}
