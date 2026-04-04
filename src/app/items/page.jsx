import Link from "next/link";
import ErrorFallback from "@/components/error-fallback.jsx";
import Paginator from "@/components/paginator.jsx";
import ViewOptions from "@/components/view-options.jsx";
import {getItems} from "@/db/items.js";
import ItemAddForm from "./item-add-form.jsx";
import ItemListItem from "./item-list-item.jsx";

const sorts = [
	{name: "Name (A-Z)", value: "nameAsc"},
	{name: "Name (Z-A)", value: "nameDesc"},
	{name: "Author (A-Z)", value: "authorAsc"},
	{name: "Author (Z-A)", value: "authorDesc"},
	{name: "Newest", value: "createdAtDesc"},
	{name: "Oldest", value: "createdAtAsc"}
];

export default async function Items({searchParams}) {
	const {sort, limit} = await searchParams;

	const parsedLimit = limit && parseInt(limit);

	const dbRes = await getItems({sort, limit: parsedLimit});
	let dbOutput;
	if (dbRes.error) {
		dbOutput = <ErrorFallback message={`Failed to fetch items: ${dbRes.error}`} />;
	} else {
		const items = dbRes.data.results;
		const count = dbRes.data.count;
		dbOutput = (
			<>
				<ul className="item-list">
					{items.map(item => (
						<ItemListItem item={item} key={item.itemId} />
					))}
				</ul>
				<Paginator count={count} limit={parsedLimit} prefix="/items" />
			</>
		);
	}

	return (
		<>
			<div><Link href="/">&larr; Back</Link></div>

			<h1>Items</h1>
			{dbOutput}

			<h2>View Options</h2>
			<ViewOptions sorts={sorts} sort={sort} limit={parsedLimit} prefix="/items" />

			<h2>Add New Item</h2>
			<ItemAddForm />
		</>
	);
}
