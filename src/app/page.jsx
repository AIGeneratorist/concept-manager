import Link from "next/link";
import SearchBox from "@/components/search-box.jsx";
import ConceptAddForm from "./concept-add-form.jsx";

async function getConcepts() {
	const res = await fetch("http://localhost:3000/api/concepts");
	if (!res.ok) {
		throw new Error("Failed to fetch concepts");
	}
	return res.json();
}

export default async function Home() {
	const concepts = await getConcepts();
	return (
		<>
			<h1>Concept Manager</h1>
			<SearchBox />

			<ul>
				{concepts.map(concept => (
					<li key={concept.conceptId}>
						<Link href={`/concept/${concept.conceptId}`}>{concept.name}</Link>
					</li>
				))}
			</ul>

			<h2>Add New Concept</h2>
			<ConceptAddForm />
		</>
	);
}
