import {DatabaseError} from "sequelize";
import {Concepts} from "@/db/db.js";

export const GET = async (req, {params}) => {
	const {id} = await params;
	try {
		const concept = await Concepts.findByPk(id);
		if (!concept) {
			return Response.json({error: "Concept not found"}, {status: 404});
		}
		return Response.json(concept);
	} catch (err) {
		if (err instanceof DatabaseError && err.message.startsWith("invalid input syntax")) {
			return Response.json({error: "Invalid ID"}, {status: 404});
		}
		return Response.json({error: `Server error: ${err}`}, {status: 500});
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
		return Response.json({error: `Server error: ${err}`}, {status: 500});
	}
};

export const DELETE = async (req, {params}) => {
	const {id} = await params;
	try {
		const deletedCount = await Concepts.destroy({where: {conceptId: id}});
		if (deletedCount == 0) {
			return Response.json({error: "Concept not found"}, {status: 404});
		}
		return new Response();
	} catch (err) {
		if (err instanceof DatabaseError && err.message.startsWith("invalid input syntax")) {
			return Response.json({error: "Invalid ID"}, {status: 404});
		}
		return Response.json({error: `Server error: ${err}`}, {status: 500});
	}
};
