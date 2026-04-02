import ItemListItem from "../../items/item-list-item.jsx";
import ConceptDeleteContainer from "./concept-delete-container.jsx";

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

			<h2>Manage Concept</h2>
			<ConceptDeleteContainer conceptId={concept.conceptId} />
		</>
	);
}
