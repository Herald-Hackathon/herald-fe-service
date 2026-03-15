import { Route, Routes } from "react-router";
import { Toaster } from "sonner";
import "./App.css";
import Layout from "@/components/layout";
import HeraldPage from "@/pages/herald";
import HomePage from "./pages/home";
import LandingPage from "@/pages/landing";
import TermsOfUsePage from "@/pages/terms";
import PrivacyPolicyPage from "@/pages/privacy";
import { ROUTES } from "./configs";

function App() {
	return (
		<>
			<Routes>
				<Route
					path={ROUTES.APP}
					element={
						<Layout>
							<HomePage />
						</Layout>
					}
				/>
				<Route path={ROUTES.LANDING} element={<LandingPage />} />
				<Route
					path="/terms"
					element={
						<Layout>
							<TermsOfUsePage />
						</Layout>
					}
				/>
				<Route
					path="/privacy"
					element={
						<Layout>
							<PrivacyPolicyPage />
						</Layout>
					}
				/>
				<Route path="*" element={<HeraldPage />} />
			</Routes>
			<Toaster position="top-right" theme="dark" richColors />
		</>
	);
}

export default App;
