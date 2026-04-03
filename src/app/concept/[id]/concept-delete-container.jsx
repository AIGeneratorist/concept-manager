"use client";

import {useRouter} from "next/navigation";
import {useState} from "react";
import {deleteConcept} from "@/db/concepts.js";

export default function ConceptDeleteContainer({conceptId}) {
	const [isOpen, setOpen] = useState(false);
	const router = useRouter();

	async function handleDelete() {
		const dbRes = await deleteConcept(conceptId);
		if (dbRes.error) {
			throw new Error("Failed to delete concept");
		}

		router.back();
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
