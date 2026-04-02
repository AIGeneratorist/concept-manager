import Link from "next/link";
import ItemListItem from "../../items/item-list-item.jsx";

async function getAuthor(id) {
	const res = await fetch(`http://localhost:3000/api/authors/${id}`);
	if (!res.ok) {
		throw new Error("Failed to fetch author");
	}
	return res.json();
}

export default async function AuthorView({params}) {
	const {id} = await params;
	const author = await getAuthor(id);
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
		</>
	);
}
