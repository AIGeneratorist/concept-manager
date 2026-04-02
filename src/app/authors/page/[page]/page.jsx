import Link from "next/link";
import Paginator from "@/components/paginator.jsx";
import ViewOptions from "@/components/view-options.jsx";
import AuthorAddForm from "../../author-add-form.jsx";
import AuthorListItem from "../../author-list-item.jsx";

const sorts = [
	{name: "Name (A-Z)", value: "nameAsc"},
	{name: "Name (Z-A)", value: "nameDesc"},
	{name: "Newest", value: "createdAtDesc"},
	{name: "Oldest", value: "createdAtAsc"}
];

async function getAuthors(page, {sort = "createdAtDesc", limit = 25}) {
	const res = await fetch(`http://localhost:3000/api/authors?page=${page}&sort=${sort}&limit=${limit}`);
	if (!res.ok) {
		throw new Error("Failed to fetch authors");
	}
	return res.json();
}

export default async function AuthorsPageView({params, searchParams}) {
	const {page} = await params;
	const {sort, limit} = await searchParams;

	const parsedPage = parseInt(page);
	const parsedLimit = limit && parseInt(limit);

	const res = await getAuthors(parsedPage, {sort, limit: parsedLimit});
	const authors = res.results;
	const count = res.count;

	return (
		<>
			<div><Link href="/">&larr; Back</Link></div>

			<h1>Authors</h1>
			<ul className="author-list">
				{authors.map(author => (
					<AuthorListItem author={author} key={author.authorId} />
				))}
			</ul>
			<Paginator page={parsedPage} count={count} limit={parsedLimit} prefix="/authors" />

			<h2>View Options</h2>
			<ViewOptions sorts={sorts} sort={sort} limit={parsedLimit} prefix="/authors" />

			<h2>Add New Author</h2>
			<AuthorAddForm />
		</>
	);
}
