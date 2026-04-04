"use client";

import {useRouter} from "next/navigation";
import {useState} from "react";
import {toast} from "react-toastify";
import {deleteICAssociationRow} from "@/db/items-concepts.js";

export default function ICAssociationRowDeleteContainer({itemId, conceptId}) {
	const [isOpen, setOpen] = useState(false);
	const router = useRouter();

	async function handleDelete() {
		const dbRes = await deleteICAssociationRow(itemId, conceptId);
		if (dbRes.error) {
			toast.error(`Failed to delete items-concepts association row: ${dbRes.error}`);
		} else {
			router.back();
		}
	}

	return (
		<>
			<button disabled={isOpen} onClick={() => setOpen(true)}>Delete</button>
			{isOpen && (
				<>
					<p>Are you sure you want to delete this items-concepts association row?</p>
					<button onClick={handleDelete}>Yes</button>
					<button onClick={() => setOpen(false)}>No</button>
				</>
			)}
		</>
	);
}
