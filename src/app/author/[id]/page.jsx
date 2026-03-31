async function getAuthor(id) {
	const res = await fetch(`http://localhost:3000/api/authors/${id}`);
	if (!res.ok) {
		throw new Error("Failed to fetch author");
	}
	return res.json();
}

export default async function AuthorView({params}) {
	const {id} = await params;
	const author = await getAuthor(id);
	return (
		<>
			<h1>View Author</h1>

			<p>{author.name}</p>

			<p>ID: {author.authorId}</p>
			<p>Comments: {author.comments || <i>No comments</i>}</p>
		</>
	);
}
