"use client";

import {useState} from "react";
import ConceptEditForm from "./concept-edit-form.jsx";

export default function ConceptEditContainer({concept}) {
	const [isOpen, setOpen] = useState(false);
	return (
		<>
			<button onClick={() => setOpen(!isOpen)}>Edit</button>
			{isOpen && (
				<ConceptEditForm concept={concept} />
			)}
		</>
	);
}
