import Link from "next/link";

export default function ConceptListItem({concept}) {
	const commentStr = concept.comments && concept.comments.length > 50 ?
		`${concept.comments.slice(0, 50)}...` :
		concept.comments;

	return (
		<li className="concept-list-item">
			<div className="concept-name">
				<Link href={`/concept/${concept.conceptId}`}>{concept.name}</Link>
			</div>
			<ul className="concept-props">
				{concept.category && <li>Category: {concept.category}</li>}
				{concept.subcategory && <li>Subcategory: {concept.subcategory}</li>}
				{concept.comments && <li>Comments: {commentStr}</li>}
			</ul>
		</li>
	);
}
