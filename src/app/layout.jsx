import "./globals.css";

export const metadata = {
	title: "Concept Manager",
	description: "A full-stack application for recording concepts"
};

export default function RootLayout({children}) {
	return (
		<html lang="en">
			<body>{children}</body>
		</html>
	);
}
