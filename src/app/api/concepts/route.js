import {Concepts} from "@/db/db.js";
import {errorToResponse} from "@/utils/utils.js";

export const GET = async () => {
	try {
		const concepts = await Concepts.findAll();
		return Response.json(concepts);
	} catch (err) {
		return errorToResponse(err);
	}
};

export const POST = async req => {
	try {
		const body = await req.json();
		if (!body.name && body.name !== undefined) {
			return Response.json({error: "Missing name"}, {status: 400});
		}

		const concept = await Concepts.create(body);
		return Response.json(concept);
	} catch (err) {
		return errorToResponse(err);
	}
};
