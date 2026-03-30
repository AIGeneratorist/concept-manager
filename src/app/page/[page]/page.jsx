import Link from "next/link";
import Paginator from "@/components/paginator.jsx";
import SearchBox from "@/components/search-box.jsx";
import ConceptAddForm from "../../concept-add-form.jsx";

async function getConcepts(page) {
	const res = await fetch(`http://localhost:3000/api/concepts?page=${page}`);
	if (!res.ok) {
		throw new Error("Failed to fetch concepts");
	}
	return res.json();
}

export default async function ConceptsPageView({params}) {
	const {page} = await params;
	const parsedPage = parseInt(page);

	const res = await getConcepts(parsedPage);
	const concepts = res.results;
	const count = res.count;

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
			<Paginator page={parsedPage} count={count} prefix="/" />

			<h2>Add New Concept</h2>
			<ConceptAddForm />
		</>
	);
}
