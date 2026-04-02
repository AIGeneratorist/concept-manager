import Link from "next/link";
import ItemListItem from "../../items/item-list-item.jsx";
import ConceptDeleteContainer from "./concept-delete-container.jsx";
import ConceptEditContainer from "./concept-edit-container.jsx";
import ICAssociationItemAddForm from "./ic-association-item-add-form.jsx";

async function getConcept(id) {
	const res = await fetch(`http://localhost:3000/api/concepts/${id}`);
	if (!res.ok) {
		throw new Error("Failed to fetch concept");
	}
	return res.json();
}

export default async function ConceptView({params}) {
	const {id} = await params;
	const concept = await getConcept(id);
	return (
		<>
			<div><Link href="/">&larr; Back</Link></div>

			<h1>View Concept</h1>

			<p>{concept.name}</p>

			<p>ID: {concept.conceptId}</p>
			<p>Category: {concept.category || <i>No category</i>}</p>
			<p>Subcategory: {concept.subcategory || <i>No subcategory</i>}</p>
			<p>Comments: {concept.comments || <i>No comments</i>}</p>

			<h2>Items</h2>
			<ul className="item-list">
				{concept.items.map(item => (
					<ItemListItem item={item} key={item.itemId} />
				))}
			</ul>

			<h3>Add Item</h3>
			<ICAssociationItemAddForm conceptId={concept.conceptId} />

			<h2>Manage Concept</h2>
			<ConceptEditContainer concept={concept} /><br />
			<ConceptDeleteContainer conceptId={concept.conceptId} />
		</>
	);
}
