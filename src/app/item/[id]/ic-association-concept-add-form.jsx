"use client";

import {useState} from "react";
import {getDateInputValue} from "@/utils/client-utils.js";

export default function ICAssociationConceptAddForm({itemId}) {
	const [inputData, setInputData] = useState({
		conceptId: "",
		value: "",
		verifiedAt: "",
		comments: ""
	});

	async function handleSubmit(ev) {
		ev.preventDefault();

		const res = await fetch(`http://localhost:3000/api/items/${itemId}/concepts/${inputData.conceptId}`, {
			method: "PUT",
			headers: {
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				value: inputData.value || null,
				verifiedAt: inputData.verifiedAt || null,
				comments: inputData.comments || null
			})
		});

		if (!res.ok) {
			throw new Error("Failed to add items-concepts association row");
		}

		setInputData({
			conceptId: "",
			value: "",
			verifiedAt: "",
			comments: ""
		});
	}

	return (
		<form onSubmit={handleSubmit}>
			<label htmlFor="input-concept-id">Concept ID:</label>{" "}
			<input
				type="number"
				name="conceptId"
				value={inputData.conceptId}
				id="input-concept-id"
				onChange={ev => setInputData({...inputData, conceptId: ev.target.value})}
			/><br />

			<label htmlFor="input-value">Value:</label>{" "}
			<input
				type="text"
				name="value"
				value={inputData.value}
				id="input-value"
				onChange={ev => setInputData({...inputData, value: ev.target.value})}
			/><br />

			<label htmlFor="input-verified-at">Verified Date:</label>{" "}
			<input
				type="datetime-local"
				name="verifiedAt"
				value={inputData.verifiedAt && getDateInputValue(inputData.verifiedAt)}
				step="1"
				id="input-verified-at"
				onChange={ev => setInputData({...inputData, verifiedAt: ev.target.value})}
			/>
			<button
				type="button"
				onClick={() => setInputData({...inputData, verifiedAt: new Date().toISOString()})}
			>
				Now
			</button>
			<br />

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
