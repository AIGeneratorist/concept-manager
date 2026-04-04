"use client";

import {useState} from "react";
import AuthorEditForm from "./author-edit-form.jsx";

export default function AuthorEditContainer({author}) {
	const [isOpen, setOpen] = useState(false);
	return (
		<>
			<button onClick={() => setOpen(!isOpen)}>Edit</button>
			{isOpen && (
				<AuthorEditForm author={author} />
			)}
		</>
	);
}
