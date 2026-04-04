"use client";

import {useState} from "react";
import ItemEditForm from "./item-edit-form.jsx";

export default function ItemEditContainer({item}) {
	const [isOpen, setOpen] = useState(false);
	return (
		<>
			<button onClick={() => setOpen(!isOpen)}>Edit</button>
			{isOpen && (
				<ItemEditForm item={item} />
			)}
		</>
	);
}
