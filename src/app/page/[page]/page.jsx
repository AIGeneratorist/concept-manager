import Link from "next/link";
import ErrorFallback from "@/components/error-fallback.jsx";
import Paginator from "@/components/paginator.jsx";
import SearchBox from "@/components/search-box.jsx";
import ViewOptions from "@/components/view-options.jsx";
import {getConcepts} from "@/db/concepts.js";
import ConceptAddForm from "../../concept-add-form.jsx";
import ConceptListItem from "../../concept-list-item.jsx";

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

export default async function ConceptsPageView({params, searchParams}) {
	const {page} = await params;
	const {sort, limit} = await searchParams;

	const parsedPage = parseInt(page);
	const parsedLimit = limit && parseInt(limit);

	const dbRes = await getConcepts({page: parsedPage, sort, limit: parsedLimit});
	let dbOutput;
	if (dbRes.error) {
		dbOutput = <ErrorFallback message={`Failed to fetch concepts: ${dbRes.error}`} />;
	} else {
		const concepts = dbRes.data.results;
		const count = dbRes.data.count;
		dbOutput = (
			<>
				<ul className="concept-list">
					{concepts.map(concept => (
						<ConceptListItem concept={concept} key={concept.conceptId} />
					))}
				</ul>
				<Paginator page={parsedPage} count={count} limit={parsedLimit} prefix="/" />
			</>
		);
	}

	return (
		<>
			<h1>Concept Manager</h1>
			<SearchBox />

			<p>
				You can view authors <Link href="/authors">here</Link> and
				items <Link href="/items">here</Link>.
			</p>

			{dbOutput}

			<h2>View Options</h2>
			<ViewOptions sorts={sorts} sort={sort} limit={parsedLimit} prefix="/" />

			<h2>Add New Concept</h2>
			<ConceptAddForm />
		</>
	);
}
