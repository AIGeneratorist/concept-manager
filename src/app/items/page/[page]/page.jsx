import Link from "next/link";
import Paginator from "@/components/paginator.jsx";
import ViewOptions from "@/components/view-options.jsx";
import ItemAddForm from "../../item-add-form.jsx";
import ItemListItem from "../../item-list-item.jsx";

const sorts = [
	{name: "Name (A-Z)", value: "nameAsc"},
	{name: "Name (Z-A)", value: "nameDesc"},
	{name: "Newest", value: "createdAtDesc"},
	{name: "Oldest", value: "createdAtAsc"}
];

async function getItems(page, {sort = "createdAtDesc", limit = 25}) {
	const res = await fetch(`http://localhost:3000/api/items?page=${page}&sort=${sort}&limit=${limit}`);
	if (!res.ok) {
		throw new Error("Failed to fetch items");
	}
	return res.json();
}

export default async function ItemsPageView({params, searchParams}) {
	const {page} = await params;
	const {sort, limit} = await searchParams;

	const parsedPage = parseInt(page);
	const parsedLimit = limit && parseInt(limit);

	const res = await getItems(parsedPage, {sort, limit: parsedLimit});
	const items = res.results;
	const count = res.count;

	return (
		<>
			<div><Link href="/">&larr; Back</Link></div>

			<h1>Items</h1>
			<ul className="item-list">
				{items.map(item => (
					<ItemListItem item={item} key={item.itemId} />
				))}
			</ul>
			<Paginator page={parsedPage} count={count} limit={parsedLimit} prefix="/items" />

			<h2>View Options</h2>
			<ViewOptions sorts={sorts} sort={sort} limit={parsedLimit} prefix="/items" />

			<h2>Add New Item</h2>
			<ItemAddForm />
		</>
	);
}
