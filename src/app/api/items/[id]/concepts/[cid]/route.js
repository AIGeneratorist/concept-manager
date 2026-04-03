import {
	deleteICAssociationRow,
	getICAssociationRow,
	getOrAddICAssociationRow,
	updateICAssociationRow
} from "@/db/items-concepts.js";
import {dbResultToResponse} from "@/utils/utils.js";

export const GET = async (req, {params}) => {
	const {id, cid} = await params;
	const dbRes = await getICAssociationRow(id, cid);
	return dbResultToResponse(dbRes);
};

export const PUT = async (req, {params}) => {
	const {id, cid} = await params;

	let body;
	try {
		body = await req.json();
	} catch (err) {
		return Response.json({error: `Invalid request body: ${err}`}, {status: 400});
	}

	const dbRes = await getOrAddICAssociationRow(id, cid, body);
	return dbResultToResponse(dbRes);
};

export const PATCH = async (req, {params}) => {
	const {id, cid} = await params;

	let body;
	try {
		body = await req.json();
	} catch (err) {
		return Response.json({error: `Invalid request body: ${err}`}, {status: 400});
	}

	const dbRes = await updateICAssociationRow(id, cid, body);
	return dbResultToResponse(dbRes);
};

export const DELETE = async (req, {params}) => {
	const {id, cid} = await params;
	const dbRes = await deleteICAssociationRow(id, cid);
	return dbResultToResponse(dbRes);
};
