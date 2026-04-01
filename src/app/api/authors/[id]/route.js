import {Authors, Items} from "@/db/db.js";
import {errorToResponse} from "@/utils/utils.js";

export const GET = async (req, {params}) => {
	const {id} = await params;
	const parsedId = parseInt(id);
	if (isNaN(parsedId)) {
		return Response.json({error: "Invalid ID"}, {status: 404});
	}

	try {
		const author = await Authors.findByPk(parsedId, {
			include: {
				model: Items,
				order: [["createdAt", "DESC"]],
				separate: true
			}
		});
		if (!author) {
			return Response.json({error: "Author not found"}, {status: 404});
		}
		return Response.json(author);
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

		const tempAuthor = Authors.build(body);
		if (!tempAuthor.changed()) {
			return Response.json({error: "Invalid field name(s)"}, {status: 400});
		}

		const [updatedCount] = await Authors.update(body, {where: {authorId: parsedId}});
		if (updatedCount == 0) {
			return Response.json({error: "Author not found"}, {status: 404});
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
		const deletedCount = await Authors.destroy({where: {authorId: parsedId}});
		if (deletedCount == 0) {
			return Response.json({error: "Author not found"}, {status: 404});
		}
		return new Response();
	} catch (err) {
		return errorToResponse(err);
	}
};
