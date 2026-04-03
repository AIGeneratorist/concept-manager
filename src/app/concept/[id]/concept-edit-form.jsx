"use client";

import {useState} from "react";
import {toast} from "react-toastify";
import {updateConcept} from "@/db/concepts.js";

export default function ConceptEditForm({concept}) {
	const [inputData, setInputData] = useState({
		name: concept.name,
		category: concept.category || "",
		subcategory: concept.subcategory || "",
		comments: concept.comments || ""
	});

	async function handleSubmit(ev) {
		ev.preventDefault();

		if (!inputData.name) {
			toast.error("Name cannot be empty");
			return;
		}

		const dbRes = await updateConcept(concept.conceptId, {
			...inputData,
			category: inputData.category || null,
			subcategory: inputData.subcategory || null,
			comments: inputData.comments || null
		});

		if (dbRes.error) {
			toast.error(`Failed to edit concept: ${dbRes.error}`);
		} else {
			toast.success("Concept edited successfully");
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

			{/*
				This input has a different ID to avoid a conflict with the
				items-concepts association item add form
			*/}
			<label htmlFor="ta-comments-2">Comments:</label>{" "}
			<textarea
				name="comments"
				value={inputData.comments}
				id="ta-comments-2"
				onChange={ev => setInputData({...inputData, comments: ev.target.value})}
			></textarea><br />

			<button type="submit">Save</button>
		</form>
	);
}
