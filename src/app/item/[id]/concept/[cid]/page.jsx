import Link from "next/link";

async function getICAssociationRow(itemId, conceptId) {
	const res = await fetch(`http://localhost:3000/api/items/${itemId}/concepts/${conceptId}`);
	if (!res.ok) {
		throw new Error("Failed to fetch items-concepts association row");
	}
	return res.json();
}

export default async function ICAssociationRowView({params}) {
	const {id, cid} = await params;

	const res = await getICAssociationRow(id, cid);
	const associationRow = res.association;
	const item = res.item;
	const concept = res.concept;

	return (
		<>
			<div><Link href={`/item/${id}`}>&larr; Back</Link></div>

			<h1>View Association Row</h1>

			<p>Item: {item.name}</p>
			<p>Concept: {concept.name}</p>
			<p>Value: {associationRow.value || <i>No value</i>}</p>
			<p>
				Verified Date:{" "}
				{associationRow.verifiedAt ? new Date(associationRow.verifiedAt).toString() : <i>No verified date</i>}
			</p>
			<p>Comments: {associationRow.comments || <i>No comments</i>}</p>
		</>
	);
}
