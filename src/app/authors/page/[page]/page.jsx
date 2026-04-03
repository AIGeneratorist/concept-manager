import Link from "next/link";
import ErrorFallback from "@/components/error-fallback.jsx";
import Paginator from "@/components/paginator.jsx";
import ViewOptions from "@/components/view-options.jsx";
import {getAuthors} from "@/db/authors.js";
import AuthorAddForm from "../../author-add-form.jsx";
import AuthorListItem from "../../author-list-item.jsx";

const sorts = [
	{name: "Name (A-Z)", value: "nameAsc"},
	{name: "Name (Z-A)", value: "nameDesc"},
	{name: "Newest", value: "createdAtDesc"},
	{name: "Oldest", value: "createdAtAsc"}
];

export default async function AuthorsPageView({params, searchParams}) {
	const {page} = await params;
	const {sort, limit} = await searchParams;

	const parsedPage = parseInt(page);
	const parsedLimit = limit && parseInt(limit);

	const dbRes = await getAuthors({page: parsedPage, sort, limit: parsedLimit});
	let dbOutput;
	if (dbRes.error) {
		dbOutput = <ErrorFallback message={`Failed to fetch authors: ${dbRes.error}`} />;
	} else {
		const authors = dbRes.data.results;
		const count = dbRes.data.count;
		dbOutput = (
			<>
				<ul className="author-list">
					{authors.map(author => (
						<AuthorListItem author={author} key={author.authorId} />
					))}
				</ul>
				<Paginator page={parsedPage} count={count} limit={parsedLimit} prefix="/authors" />
			</>
		);
	}

	return (
		<>
			<div><Link href="/">&larr; Back</Link></div>

			<h1>Authors</h1>
			{dbOutput}

			<h2>View Options</h2>
			<ViewOptions sorts={sorts} sort={sort} limit={parsedLimit} prefix="/authors" />

			<h2>Add New Author</h2>
			<AuthorAddForm />
		</>
	);
}
