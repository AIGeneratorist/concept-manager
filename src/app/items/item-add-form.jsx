"use client";

import {useState} from "react";
import {toast} from "react-toastify";
import {addItemFromClient} from "@/db/items.js";

export default function ItemAddForm() {
	const [inputData, setInputData] = useState({
		name: "",
		authorId: "",
		comments: ""
	});

	async function handleSubmit(ev) {
		ev.preventDefault();

		if (!inputData.name) {
			toast.error("Name cannot be empty");
			return;
		}

		const dbRes = await addItemFromClient({
			...inputData,
			authorId: inputData.authorId ? parseInt(inputData.authorId) : null,
			comments: inputData.comments || null
		});

		if (dbRes.error) {
			toast.error(`Failed to add item: ${dbRes.error}`);
			return;
		}

		setInputData({
			name: "",
			authorId: "",
			comments: ""
		});

		toast.success("Item added successfully");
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

			<label htmlFor="input-author-id">Author ID:</label>{" "}
			<input
				type="number"
				name="authorId"
				value={inputData.authorId}
				id="input-author-id"
				onChange={ev => setInputData({...inputData, authorId: ev.target.value})}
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
