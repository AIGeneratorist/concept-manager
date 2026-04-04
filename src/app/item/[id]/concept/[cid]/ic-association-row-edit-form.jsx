"use client";

import {useState} from "react";
import {toast} from "react-toastify";
import {updateICAssociationRow} from "@/db/items-concepts.js";
import {getDateInputValue} from "@/utils/client-utils.js";

export default function ICAssociationRowEditForm({associationRow}) {
	const [inputData, setInputData] = useState({
		value: associationRow.value || "",
		verifiedAt: associationRow.verifiedAt || "",
		comments: associationRow.comments || ""
	});

	async function handleSubmit(ev) {
		ev.preventDefault();

		const dbRes = await updateICAssociationRow(associationRow.itemId, associationRow.conceptId, {
			value: inputData.value || null,
			verifiedAt: inputData.verifiedAt || null,
			comments: inputData.comments || null
		});

		if (dbRes.error) {
			toast.error(`Failed to edit items-concepts association row: ${dbRes.error}`);
		} else {
			toast.success("Items-concepts association row edited successfully");
		}
	}

	return (
		<form onSubmit={handleSubmit}>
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

			<button type="submit">Save</button>
		</form>
	);
}
