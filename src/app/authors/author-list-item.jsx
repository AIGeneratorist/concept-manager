export default function AuthorListItem({author}) {
	const commentStr = author.comments && author.comments.length > 50 ?
		`${author.comments.slice(0, 50)}...` :
		author.comments;

	return (
		<li className="author-list-item">
			<div className="author-name">{author.name}</div>
			<ul className="author-props">
				{author.comments && <li>Comments: {commentStr}</li>}
			</ul>
		</li>
	);
}
