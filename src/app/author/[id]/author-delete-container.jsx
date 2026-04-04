"use client";

import {useRouter} from "next/navigation";
import {useState} from "react";
import {toast} from "react-toastify";
import {deleteAuthor} from "@/db/authors.js";

export default function AuthorDeleteContainer({authorId}) {
	const [isOpen, setOpen] = useState(false);
	const router = useRouter();

	async function handleDelete() {
		const dbRes = await deleteAuthor(authorId);
		if (dbRes.error) {
			toast.error(`Failed to delete author: ${dbRes.error}`);
		} else {
			router.back();
		}
	}

	return (
		<>
			<button disabled={isOpen} onClick={() => setOpen(true)}>Delete</button>
			{isOpen && (
				<>
					<p>Are you sure you want to delete this author?</p>
					<button onClick={handleDelete}>Yes</button>
					<button onClick={() => setOpen(false)}>No</button>
				</>
			)}
		</>
	);
}
