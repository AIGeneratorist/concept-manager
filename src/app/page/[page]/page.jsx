import Link from "next/link";
import Paginator from "@/components/paginator.jsx";
import SearchBox from "@/components/search-box.jsx";
import ViewOptions from "@/components/view-options.jsx";
import ConceptAddForm from "../../concept-add-form.jsx";

async function getConcepts(page, {sort = "createdAtDesc"}) {
	const res = await fetch(`http://localhost:3000/api/concepts?page=${page}&sort=${sort}`);
	if (!res.ok) {
		throw new Error("Failed to fetch concepts");
	}
	return res.json();
}

export default async function ConceptsPageView({params, searchParams}) {
	const {page} = await params;
	const {sort} = await searchParams;

	const parsedPage = parseInt(page);

	const res = await getConcepts(parsedPage, {sort});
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

			<h2>View Options</h2>
			<ViewOptions sort={sort} prefix="/" />

			<h2>Add New Concept</h2>
			<ConceptAddForm />
		</>
	);
}
