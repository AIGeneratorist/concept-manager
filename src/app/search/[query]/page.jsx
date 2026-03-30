import Link from "next/link";
import SearchBox from "@/components/search-box.jsx";

async function searchConcepts(query) {
	const res = await fetch(`http://localhost:3000/api/concepts/search/${encodeURIComponent(query)}`);
	if (!res.ok) {
		throw new Error("Failed to search concepts");
	}
	return res.json();
}

export default async function ConceptSearch({params}) {
	const {query} = await params;
	const parsedQuery = decodeURIComponent(query);
	const concepts = await searchConcepts(parsedQuery);

	return (
		<>
			<h1>Search: {parsedQuery}</h1>
			<SearchBox query={parsedQuery} />

			<ul>
				{concepts.map(concept => (
					<li key={concept.conceptId}>
						<Link href={`/concept/${concept.conceptId}`}>{concept.name}</Link>
					</li>
				))}
			</ul>
		</>
	);
}
