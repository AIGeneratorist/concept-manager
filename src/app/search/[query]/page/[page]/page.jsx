import Link from "next/link";
import Paginator from "@/components/paginator.jsx";
import SearchBox from "@/components/search-box.jsx";
import ViewOptions from "@/components/view-options.jsx";
import {searchConcepts} from "@/db/concepts.js";
import ConceptListItem from "../../../../concept-list-item.jsx";

const sorts = [
	{name: "Name (A-Z)", value: "nameAsc"},
	{name: "Name (Z-A)", value: "nameDesc"},
	{name: "Newest", value: "createdAtDesc"},
	{name: "Oldest", value: "createdAtAsc"},
	{name: "Category (A-Z)", value: "categoryAsc"},
	{name: "Category (Z-A)", value: "categoryDesc"},
	{name: "Subcategory (A-Z)", value: "subcategoryAsc"},
	{name: "Subcategory (Z-A)", value: "subcategoryDesc"}
];

export default async function ConceptSearchPageView({params, searchParams}) {
	const {query, page} = await params;
	const {sort, limit} = await searchParams;

	const parsedQuery = decodeURIComponent(query);
	const parsedPage = parseInt(page);
	const parsedLimit = limit && parseInt(limit);
	const prefix = `/search/${query}`;

	const dbRes = await searchConcepts(parsedQuery, {page: parsedPage, sort, limit: parsedLimit});
	if (dbRes.error) {
		throw new Error("Failed to search concepts");
	}

	const concepts = dbRes.data.results;
	const count = dbRes.data.count;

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
