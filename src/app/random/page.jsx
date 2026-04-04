"use client";

import Link from "next/link";
import {useState} from "react";
import {toast} from "react-toastify";
import {getRandomConceptFromClient} from "@/db/concepts.js";
import ConceptListItem from "../concept-list-item.jsx";

export default function ConceptRandomizer() {
	const [concept, setConcept] = useState(null);

	async function handleRefresh() {
		setConcept(null);

		const dbRes = await getRandomConceptFromClient();
		if (dbRes.error) {
			toast.error(`Failed to fetch random concept: ${dbRes.error}`);
		} else {
			setConcept(dbRes.data);
		}
	}

	return (
		<>
			<div><Link href="/">&larr; Back</Link></div>

			<h1>Concept Randomizer</h1>
			<ul className="concept-list">
				{concept && <ConceptListItem concept={concept} />}
			</ul>

			<button onClick={handleRefresh}>Refresh</button>
		</>
	);
}
