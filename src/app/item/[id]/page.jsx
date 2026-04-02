import Link from "next/link";
import ConceptListItem from "../../concept-list-item.jsx";
import ICAssociationConceptAddForm from "./ic-association-concept-add-form.jsx";

async function getItem(id) {
	const res = await fetch(`http://localhost:3000/api/items/${id}`);
	if (!res.ok) {
		throw new Error("Failed to fetch item");
	}
	return res.json();
}

export default async function ItemView({params}) {
	const {id} = await params;
	const item = await getItem(id);
	return (
		<>
			<div><Link href="/items">&larr; Back</Link></div>

			<h1>View Item</h1>

			<p>{item.name}</p>

			<p>ID: {item.itemId}</p>
			<p>Author: {item.author?.name || <i>No author</i>}</p>
			<p>Comments: {item.comments || <i>No comments</i>}</p>

			<h2>Concepts</h2>
			<ul className="concept-list">
				{item.concepts.map(concept => (
					<ConceptListItem concept={concept} key={concept.conceptId} />
				))}
			</ul>

			<h3>Add Concept</h3>
			<ICAssociationConceptAddForm itemId={item.itemId} />
		</>
	);
}
