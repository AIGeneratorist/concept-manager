import Link from "next/link";
import ErrorFallback from "@/components/error-fallback.jsx";
import {getAuthor} from "@/db/authors.js";
import ItemListItem from "../../items/item-list-item.jsx";
import AuthorDeleteContainer from "./author-delete-container.jsx";
import AuthorEditContainer from "./author-edit-container.jsx";

export default async function AuthorView({params}) {
	const {id} = await params;

	const dbRes = await getAuthor(id);
	if (dbRes.error) {
		return (
			<>
				<div><Link href="/authors">&larr; Back</Link></div>
				<h1>View Author</h1>
				<ErrorFallback message={`Failed to fetch author: ${dbRes.error}`} />
			</>
		);
	}

	// The DB object cannot be sent directly to the client, so transforming is required
	const author = dbRes.data.toJSON();

	return (
		<>
			<div><Link href="/authors">&larr; Back</Link></div>

			<h1>View Author</h1>

			<p>{author.name}</p>

			<p>ID: {author.authorId}</p>
			<p>Comments: {author.comments || <i>No comments</i>}</p>

			<h2>Items</h2>
			<ul className="item-list">
				{author.items.map(item => (
					<ItemListItem item={item} author={author} key={item.itemId} />
				))}
			</ul>

			<h2>Manage Author</h2>
			<AuthorEditContainer author={author} /><br />
			<AuthorDeleteContainer authorId={author.authorId} />
		</>
	);
}
