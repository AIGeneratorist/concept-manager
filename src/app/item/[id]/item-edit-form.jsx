"use client";

import {useState} from "react";
import {toast} from "react-toastify";
import {updateItem} from "@/db/items.js";

export default function ItemEditForm({item}) {
	const [inputData, setInputData] = useState({
		name: item.name,
		authorId: item.authorId || "",
		comments: item.comments || ""
	});

	async function handleSubmit(ev) {
		ev.preventDefault();

		if (!inputData.name) {
			toast.error("Name cannot be empty");
			return;
		}

		const dbRes = await updateItem(item.itemId, {
			...inputData,
			authorId: inputData.authorId ? parseInt(inputData.authorId) : null,
			comments: inputData.comments || null
		});

		if (dbRes.error) {
			toast.error(`Failed to edit item: ${dbRes.error}`);
		} else {
			toast.success("Item edited successfully");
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

			<label htmlFor="input-author-id">Author ID:</label>{" "}
			<input
				type="number"
				name="authorId"
				value={inputData.authorId}
				id="input-author-id"
				onChange={ev => setInputData({...inputData, authorId: ev.target.value})}
			/><br />

			{/*
				This input has a different ID to avoid a conflict with the
				items-concepts association concept add form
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
