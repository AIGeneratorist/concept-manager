import {Authors, Concepts, Items} from "@/db/db.js";
import {errorToResponse} from "@/utils/utils.js";

export const GET = async (req, {params}) => {
	const {id} = await params;
	const parsedId = parseInt(id);
	if (isNaN(parsedId)) {
		return Response.json({error: "Invalid ID"}, {status: 404});
	}

	try {
		const item = await Items.findByPk(parsedId, {include: [Authors, Concepts]});
		if (!item) {
			return Response.json({error: "Item not found"}, {status: 404});
		}

		item.concepts.sort((a, b) => b.conceptId - a.conceptId);

		return Response.json(item);
	} catch (err) {
		return errorToResponse(err);
	}
};

export const PATCH = async (req, {params}) => {
	const {id} = await params;
	const parsedId = parseInt(id);
	if (isNaN(parsedId)) {
		return Response.json({error: "Invalid ID"}, {status: 404});
	}

	try {
		const body = await req.json();
		if (!body.name && body.name !== undefined) {
			return Response.json({error: "Missing name"}, {status: 400});
		}

		const tempItem = Items.build(body);
		if (!tempItem.changed()) {
			return Response.json({error: "Invalid field name(s)"}, {status: 400});
		}

		const [updatedCount] = await Items.update(body, {where: {itemId: parsedId}});
		if (updatedCount == 0) {
			return Response.json({error: "Item not found"}, {status: 404});
		}

		return new Response();
	} catch (err) {
		return errorToResponse(err);
	}
};

export const DELETE = async (req, {params}) => {
	const {id} = await params;
	const parsedId = parseInt(id);
	if (isNaN(parsedId)) {
		return Response.json({error: "Invalid ID"}, {status: 404});
	}

	try {
		const deletedCount = await Items.destroy({where: {itemId: parsedId}});
		if (deletedCount == 0) {
			return Response.json({error: "Item not found"}, {status: 404});
		}
		return new Response();
	} catch (err) {
		return errorToResponse(err);
	}
};
