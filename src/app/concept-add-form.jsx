"use client";

import {useState} from "react";
import {toast} from "react-toastify";
import {addConceptFromClient} from "@/db/concepts.js";

export default function ConceptAddForm() {
	const [inputData, setInputData] = useState({
		name: "",
		category: "",
		subcategory: "",
		comments: ""
	});

	async function handleSubmit(ev) {
		ev.preventDefault();

		if (!inputData.name) {
			toast.error("Name cannot be empty");
			return;
		}

		const dbRes = await addConceptFromClient({
			...inputData,
			category: inputData.category || null,
			subcategory: inputData.subcategory || null,
			comments: inputData.comments || null
		});

		if (dbRes.error) {
			toast.error(`Failed to add concept: ${dbRes.error}`);
			return;
		}

		setInputData({
			name: "",
			category: "",
			subcategory: "",
			comments: ""
		});

		toast.success("Concept added successfully");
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
