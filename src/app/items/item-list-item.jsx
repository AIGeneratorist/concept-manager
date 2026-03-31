export default function ItemListItem({item}) {
	const commentStr = item.comments && item.comments.length > 50 ?
		`${item.comments.slice(0, 50)}...` :
		item.comments;

	return (
		<li className="item-list-item">
			<div className="item-name">{item.name}</div>
			<ul className="item-props">
				{item.comments && <li>Comments: {commentStr}</li>}
			</ul>
		</li>
	);
}
