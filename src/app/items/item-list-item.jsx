import Link from "next/link";

export default function ItemListItem({item, author}) {
	const commentStr = item.comments && item.comments.length > 50 ?
		`${item.comments.slice(0, 50)}...` :
		item.comments;

	const associationData = item.items_concepts;
	let associationElem;
	let linkURL;
	if (associationData) {
		if (associationData.value || associationData.verifiedAt || associationData.comments) {
			const associationCommentStr = associationData.comments && associationData.comments.length > 50 ?
				`${associationData.comments.slice(0, 50)}...` :
				associationData.comments;
			associationElem = (
				<ul className="item-props">
					Association:{" "}
					{associationData.value && <li>Value: {associationData.value}</li>}
					{associationData.verifiedAt && (
						<li>Verified: {new Date(associationData.verifiedAt).toLocaleDateString()}</li>
					)}
					{associationData.comments && <li>Comments: {associationCommentStr}</li>}
				</ul>
			);
		}

		linkURL = `/item/${item.itemId}/concept/${associationData.conceptId}`;
	} else {
		linkURL = `/item/${item.itemId}`;
	}

	return (
		<li className="item-list-item">
			<div className="item-name">
				<Link href={linkURL}>{item.name}</Link>
			</div>
			<ul className="item-props">
				<li>Author: {author?.name || item.author?.name || <i>N/A</i>}</li>
				{item.comments && <li>Comments: {commentStr}</li>}
			</ul>
			{associationElem}
		</li>
	);
}
