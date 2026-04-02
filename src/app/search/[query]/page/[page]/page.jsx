import Link from "next/link";
import Paginator from "@/components/paginator.jsx";
import SearchBox from "@/components/search-box.jsx";
import ViewOptions from "@/components/view-options.jsx";
import ConceptListItem from "../../../../concept-list-item.jsx";

const sorts = [
	{name: "Name (A-Z)", value: "nameAsc"},
	{name: "Name (Z-A)", value: "nameDesc"},
	{name: "Newest", value: "createdAtDesc"},
	{name: "Oldest", value: "createdAtAsc"}
];

async function searchConcepts(query, page, {sort = "createdAtDesc", limit = 25}) {
	const res = await fetch(`http://localhost:3000/api/concepts/search/${encodeURIComponent(query)}` +
		`?page=${page}&sort=${sort}&limit=${limit}`);
	if (!res.ok) {
		throw new Error("Failed to search concepts");
	}
	return res.json();
}

export default async function ConceptSearchPageView({params, searchParams}) {
	const {query, page} = await params;
	const {sort, limit} = await searchParams;

	const parsedQuery = decodeURIComponent(query);
	const parsedPage = parseInt(page);
	const parsedLimit = limit && parseInt(limit);
	const prefix = `/search/${query}`;

	const res = await searchConcepts(parsedQuery, parsedPage, {sort, limit: parsedLimit});
	const concepts = res.results;
	const count = res.count;

	return (
		<>
			<div><Link href="/">&larr; Back</Link></div>

			<h1>Search: {parsedQuery}</h1>
			<SearchBox query={parsedQuery} />

			<ul className="concept-list">
				{concepts.map(concept => (
					<ConceptListItem concept={concept} key={concept.conceptId} />
				))}
			</ul>
			<Paginator page={parsedPage} count={count} limit={parsedLimit} prefix={prefix} />

			<h2>View Options</h2>
			<ViewOptions sorts={sorts} sort={sort} limit={parsedLimit} prefix={prefix} />
		</>
	);
}
