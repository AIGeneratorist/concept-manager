import {ToastContainer} from "react-toastify";
import NavContainer from "@/components/nav-container.jsx";
import "./globals.css";

export const metadata = {
	title: "Concept Manager",
	description: "A full-stack application for recording concepts"
};

export default function RootLayout({children}) {
	return (
		<html lang="en">
			<body>
				<div id="outer-container">
					<NavContainer />
					<main>{children}</main>
					<ToastContainer toastClassName="toast" theme="dark" />
				</div>
			</body>
		</html>
	);
}
