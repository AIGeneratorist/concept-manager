"use client";

import {useRouter} from "next/navigation";
import {useState} from "react";
import {toast} from "react-toastify";
import {deleteConcept} from "@/db/concepts.js";

export default function ConceptDeleteContainer({conceptId}) {
	const [isOpen, setOpen] = useState(false);
	const router = useRouter();

	async function handleDelete() {
		const dbRes = await deleteConcept(conceptId);
		if (dbRes.error) {
			toast.error(`Failed to delete concept: ${dbRes.error}`);
		} else {
			router.back();
		}
	}

	return (
		<>
			<button disabled={isOpen} onClick={() => setOpen(true)}>Delete</button>
			{isOpen && (
				<>
					<p>Are you sure you want to delete this concept?</p>
					<button onClick={handleDelete}>Yes</button>
					<button onClick={() => setOpen(false)}>No</button>
				</>
			)}
		</>
	);
}
