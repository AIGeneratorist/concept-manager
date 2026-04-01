import Link from "next/link";

export default function ItemListItem({item, author}) {
	const commentStr = item.comments && item.comments.length > 50 ?
		`${item.comments.slice(0, 50)}...` :
		item.comments;

	return (
		<li className="item-list-item">
			<div className="item-name">
				<Link href={`/item/${item.itemId}`}>{item.name}</Link>
			</div>
			<ul className="item-props">
				<li>Author: {author?.name || item.author?.name || <i>N/A</i>}</li>
				{item.comments && <li>Comments: {commentStr}</li>}
			</ul>
		</li>
	);
}
