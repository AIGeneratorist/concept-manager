"use client";

import {useState} from "react";

export default function ConceptAddForm() {
	const [inputData, setInputData] = useState({
		name: "",
		category: "",
		subcategory: "",
		comments: ""
	});

	async function handleSubmit(ev) {
		ev.preventDefault();

		const res = await fetch("http://localhost:3000/api/concepts", {
			method: "POST",
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				...inputData,
				category: inputData.category || null,
				subcategory: inputData.subcategory || null,
				comments: inputData.comments || null
			})
		});

		if (!res.ok) {
			throw new Error("Failed to add concept");
		}

		setInputData({
			name: "",
			category: "",
			subcategory: "",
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

			<label htmlFor="input-category">Category:</label>{" "}
			<input
				type="text"
				name="category"
				value={inputData.category}
				id="input-category"
				onChange={ev => setInputData({...inputData, category: ev.target.value})}
			/><br />

			<label htmlFor="input-subcategory">Subcategory:</label>{" "}
			<input
				type="text"
				name="subcategory"
				value={inputData.subcategory}
				id="input-subcategory"
				onChange={ev => setInputData({...inputData, subcategory: ev.target.value})}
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
