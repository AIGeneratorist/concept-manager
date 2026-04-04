"use client";

import {useState} from "react";
import ICAssociationRowEditForm from "./ic-association-row-edit-form.jsx";

export default function ICAssociationRowEditContainer({associationRow}) {
	const [isOpen, setOpen] = useState(false);
	return (
		<>
			<button onClick={() => setOpen(!isOpen)}>Edit</button>
			{isOpen && (
				<ICAssociationRowEditForm associationRow={associationRow} />
			)}
		</>
	);
}
