import Link from "next/link";
import ErrorFallback from "@/components/error-fallback.jsx";
import {getItem} from "@/db/items.js";
import ConceptListItem from "../../concept-list-item.jsx";
import ICAssociationConceptAddForm from "./ic-association-concept-add-form.jsx";
import ItemDeleteContainer from "./item-delete-container.jsx";

export default async function ItemView({params}) {
	const {id} = await params;

	const dbRes = await getItem(id);
	if (dbRes.error) {
		return (
			<>
				<div><Link href="/items">&larr; Back</Link></div>
				<h1>View Item</h1>
				<ErrorFallback message={`Failed to fetch item: ${dbRes.error}`} />
			</>
		);
	}

	const item = dbRes.data;

	return (
		<>
			<div><Link href="/items">&larr; Back</Link></div>

			<h1>View Item</h1>

			<p>{item.name}</p>

			<p>ID: {item.itemId}</p>
			<p>
				Author:{" "}
				{item.author ? (
					<Link href={`/author/${item.author.authorId}`}>{item.author.name}</Link>
				) : (
					<i>No author</i>
				)}
			</p>
			<p>Comments: {item.comments || <i>No comments</i>}</p>

			<h2>Concepts</h2>
			<ul className="concept-list">
				{item.concepts.map(concept => (
					<ConceptListItem concept={concept} key={concept.conceptId} />
				))}
			</ul>

			<h3>Add Concept</h3>
			<ICAssociationConceptAddForm itemId={item.itemId} />

			<h2>Manage Item</h2>
			<ItemDeleteContainer itemId={item.itemId} />
		</>
	);
}
