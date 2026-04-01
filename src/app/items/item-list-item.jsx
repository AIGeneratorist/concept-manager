import Link from "next/link";

export default function ItemListItem({item}) {
	const commentStr = item.comments && item.comments.length > 50 ?
		`${item.comments.slice(0, 50)}...` :
		item.comments;

	return (
		<li className="item-list-item">
			<div className="item-name">
				<Link href={`/item/${item.itemId}`}>{item.name}</Link>
			</div>
			<ul className="item-props">
				{item.comments && <li>Comments: {commentStr}</li>}
			</ul>
		</li>
	);
}
