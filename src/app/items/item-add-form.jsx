"use client";

import {useState} from "react";

export default function ItemAddForm() {
	const [inputData, setInputData] = useState({
		name: "",
		authorId: "",
		comments: ""
	});

	async function handleSubmit(ev) {
		ev.preventDefault();

		const res = await fetch("http://localhost:3000/api/items", {
			method: "POST",
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				...inputData,
				authorId: inputData.authorId ? parseInt(inputData.authorId) : null,
				comments: inputData.comments || null
			})
		});

		if (!res.ok) {
			throw new Error("Failed to add item");
		}

		setInputData({
			name: "",
			authorId: "",
			comments: ""
		});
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
