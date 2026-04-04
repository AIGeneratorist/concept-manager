"use client";

import {useState} from "react";
import {toast} from "react-toastify";
import {updateAuthor} from "@/db/authors.js";

export default function AuthorEditForm({author}) {
	const [inputData, setInputData] = useState({
		name: author.name,
		comments: author.comments || ""
	});

	async function handleSubmit(ev) {
		ev.preventDefault();

		if (!inputData.name) {
			toast.error("Name cannot be empty");
			return;
		}

		const dbRes = await updateAuthor(author.authorId, {
			...inputData,
			comments: inputData.comments || null
		});

		if (dbRes.error) {
			toast.error(`Failed to edit author: ${dbRes.error}`);
		} else {
			toast.success("Author edited successfully");
		}
	}

	return (
		<form onSubmit={handleSubmit}>
			<label htmlFor="input-name">Name:</label>{" "}
			<input
				type="text"
				name="name"
				value={inputData.name}
				autoComplete="off"
				id="input-name"
				onChange={ev => setInputData({...inputData, name: ev.target.value})}
			/><br />

			<label htmlFor="ta-comments">Comments:</label>{" "}
			<textarea
				name="comments"
				value={inputData.comments}
				id="ta-comments"
				onChange={ev => setInputData({...inputData, comments: ev.target.value})}
			></textarea><br />

			<button type="submit">Save</button>
		</form>
	);
}
