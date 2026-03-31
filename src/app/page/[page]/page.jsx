import Link from "next/link";
import Paginator from "@/components/paginator.jsx";
import SearchBox from "@/components/search-box.jsx";
import ViewOptions from "@/components/view-options.jsx";
import ConceptAddForm from "../../concept-add-form.jsx";
import ConceptListItem from "../../concept-list-item.jsx";

const sorts = [
	{name: "Name (A-Z)", value: "nameAsc"},
	{name: "Name (Z-A)", value: "nameDesc"},
	{name: "Newest", value: "createdAtDesc"},
	{name: "Oldest", value: "createdAtAsc"}
];

async function getConcepts(page, {sort = "createdAtDesc", limit = 25}) {
	const res = await fetch(`http://localhost:3000/api/concepts?page=${page}&sort=${sort}&limit=${limit}`);
	if (!res.ok) {
		throw new Error("Failed to fetch concepts");
	}
	return res.json();
}

export default async function ConceptsPageView({params, searchParams}) {
	const {page} = await params;
	const {sort, limit} = await searchParams;

	const parsedPage = parseInt(page);
	const parsedLimit = limit && parseInt(limit);

	const res = await getConcepts(parsedPage, {sort, limit: parsedLimit});
	const concepts = res.results;
	const count = res.count;

	return (
		<>
			<h1>Concept Manager</h1>
			<SearchBox />

			<p>
				You can view authors <Link href="/authors">here</Link> and
				items <Link href="/items">here</Link>.
			</p>

			<ul className="concept-list">
				{concepts.map(concept => (
					<ConceptListItem concept={concept} key={concept.conceptId} />
				))}
			</ul>
			<Paginator page={parsedPage} count={count} limit={parsedLimit} prefix="/" />

			<h2>View Options</h2>
			<ViewOptions sorts={sorts} sort={sort} limit={parsedLimit} prefix="/" />

			<h2>Add New Concept</h2>
			<ConceptAddForm />
		</>
	);
}
