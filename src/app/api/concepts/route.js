import {Concepts} from "@/db/db.js";
import {errorToResponse, parseQueryParams} from "@/utils/utils.js";

export const GET = async req => {
	const parseRes = parseQueryParams(req, Concepts);
	if (parseRes.error) {
		return Response.json(parseRes, {status: 400});
	}

	try {
		const {rows, count} = await Concepts.findAndCountAll(parseRes.data);
		return Response.json({results: rows, count});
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
