import Link from "next/link";

export default function ConceptListItem({concept}) {
	const commentStr = concept.comments && concept.comments.length > 50 ?
		`${concept.comments.slice(0, 50)}...` :
		concept.comments;

	const associationData = concept.items_concepts;
	let associationElem;
	let linkURL;
	if (associationData) {
		if (associationData.value || associationData.verifiedAt || associationData.comments) {
			const associationCommentStr = associationData.comments && associationData.comments.length > 50 ?
				`${associationData.comments.slice(0, 50)}...` :
				associationData.comments;
			associationElem = (
				<ul className="concept-props">
					Association:{" "}
					{associationData.value && <li>Value: {associationData.value}</li>}
					{associationData.verifiedAt && (
						<li>Verified: {new Date(associationData.verifiedAt).toLocaleDateString()}</li>
					)}
					{associationData.comments && <li>Comments: {associationCommentStr}</li>}
				</ul>
			);
		}

		linkURL = `/item/${associationData.itemId}/concept/${concept.conceptId}`;
	} else {
		linkURL = `/concept/${concept.conceptId}`;
	}

	return (
		<li className="concept-list-item">
			<div className="concept-name">
				<Link href={linkURL}>{concept.name}</Link>
			</div>
			<ul className="concept-props">
				{concept.category && <li>Category: {concept.category}</li>}
				{concept.subcategory && <li>Subcategory: {concept.subcategory}</li>}
				{concept.comments && <li>Comments: {commentStr}</li>}
			</ul>
			{associationElem}
		</li>
	);
}
