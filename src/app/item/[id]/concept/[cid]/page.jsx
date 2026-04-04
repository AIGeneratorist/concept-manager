import Link from "next/link";
import ErrorFallback from "@/components/error-fallback.jsx";
import {getICAssociationRow} from "@/db/items-concepts.js";
import ICAssociationRowDeleteContainer from "./ic-association-row-delete-container.jsx";
import ICAssociationRowEditContainer from "./ic-association-row-edit-container.jsx";

export default async function ICAssociationRowView({params}) {
	const {id, cid} = await params;

	const dbRes = await getICAssociationRow(id, cid);
	if (dbRes.error) {
		return (
			<>
				<div><Link href={`/item/${id}`}>&larr; Back</Link></div>
				<h1>View Association Row</h1>
				<ErrorFallback message={`Failed to fetch items-concepts association row: ${dbRes.error}`} />
			</>
		);
	}

	// The items-concepts association row DB object cannot be sent directly to the client, so transforming is required
	const associationRow = dbRes.data.association.toJSON();

	const item = dbRes.data.item;
	const concept = dbRes.data.concept;

	return (
		<>
			<div><Link href={`/item/${id}`}>&larr; Back</Link></div>

			<h1>View Association Row</h1>

			<p>
				Item:{" "}
				<Link href={`/item/${item.itemId}`}>{item.name}</Link>
			</p>
			<p>
				Concept:{" "}
				<Link href={`/concept/${concept.conceptId}`}>{concept.name}</Link>
			</p>
			<p>Value: {associationRow.value || <i>No value</i>}</p>
			<p>
				Verified Date:{" "}
				{associationRow.verifiedAt ? new Date(associationRow.verifiedAt).toString() : <i>No verified date</i>}
			</p>
			<p>Comments: {associationRow.comments || <i>No comments</i>}</p>

			<h2>Manage Association Row</h2>
			<ICAssociationRowEditContainer associationRow={associationRow} /><br />
			<ICAssociationRowDeleteContainer itemId={associationRow.itemId} conceptId={associationRow.conceptId} />
		</>
	);
}
