import { Route, Routes } from "react-router";
import { Toaster } from "sonner";
import "./App.css";
import Layout from "@/components/layout";
import HeraldPage from "@/pages/herald";
import HomePage from "./pages/home";

function App() {
	return (
		<>
			<Routes>
				<Route
					path="/"
					element={
						<Layout>
							<HomePage />
						</Layout>
					}
				/>
				<Route path="*" element={<HeraldPage />} />
			</Routes>
			<Toaster
				position="top-right"
				theme="dark"
				richColors
			/>
		</>
	);
}

export default App;
