import {Authors, Concepts, Items} from "@/db/db.js";
import {errorToResponse} from "@/utils/utils.js";

export const GET = async (req, {params}) => {
	const {id} = await params;
	const parsedId = parseInt(id);
	if (isNaN(parsedId)) {
		return Response.json({error: "Invalid ID"}, {status: 404});
	}

	try {
		const concept = await Concepts.findByPk(parsedId, {
			include: {model: Items, include: Authors}
		});
		if (!concept) {
			return Response.json({error: "Concept not found"}, {status: 404});
		}

		concept.items.sort((a, b) => b.itemId - a.itemId);

		return Response.json(concept);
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

		const tempConcept = Concepts.build(body);
		if (!tempConcept.changed()) {
			return Response.json({error: "Invalid field name(s)"}, {status: 400});
		}

		const [updatedCount] = await Concepts.update(body, {where: {conceptId: parsedId}});
		if (updatedCount == 0) {
			return Response.json({error: "Concept not found"}, {status: 404});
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
		const deletedCount = await Concepts.destroy({where: {conceptId: parsedId}});
		if (deletedCount == 0) {
			return Response.json({error: "Concept not found"}, {status: 404});
		}
		return new Response();
	} catch (err) {
		return errorToResponse(err);
	}
};
