import {deleteItem, getItem, updateItem} from "@/db/items.js";
import {dbResultToResponse} from "@/utils/utils.js";

export const GET = async (req, {params}) => {
	const {id} = await params;
	const dbRes = await getItem(id);
	return dbResultToResponse(dbRes);
};

export const PATCH = async (req, {params}) => {
	const {id} = await params;

	let body;
	try {
		body = await req.json();
	} catch (err) {
		return Response.json({error: `Invalid request body: ${err}`}, {status: 400});
	}

	const dbRes = await updateItem(id, body);
	return dbResultToResponse(dbRes);
};

export const DELETE = async (req, {params}) => {
	const {id} = await params;
	const dbRes = await deleteItem(id);
	return dbResultToResponse(dbRes);
};
