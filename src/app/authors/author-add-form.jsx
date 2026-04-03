"use client";

import {useState} from "react";
import {toast} from "react-toastify";
import {addAuthorFromClient} from "@/db/authors.js";

export default function AuthorAddForm() {
	const [inputData, setInputData] = useState({
		name: "",
		comments: ""
	});

	async function handleSubmit(ev) {
		ev.preventDefault();

		if (!inputData.name) {
			toast.error("Name cannot be empty");
			return;
		}

		const dbRes = await addAuthorFromClient({
			...inputData,
			comments: inputData.comments || null
		});

		if (dbRes.error) {
			toast.error(`Failed to add author: ${dbRes.error}`);
			return;
		}

		setInputData({
			name: "",
			comments: ""
		});

		toast.success("Author added successfully");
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

			<button type="submit">Add</button>
		</form>
	);
}
