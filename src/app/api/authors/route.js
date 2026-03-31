import {Authors} from "@/db/db.js";
import {errorToResponse, parseQueryParams} from "@/utils/utils.js";

export const GET = async req => {
	const parseRes = parseQueryParams(req, Authors);
	if (parseRes.error) {
		return Response.json(parseRes, {status: 400});
	}

	try {
		const {rows, count} = await Authors.findAndCountAll(parseRes.data);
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

		const author = await Authors.create(body);
		return Response.json(author);
	} catch (err) {
		return errorToResponse(err);
	}
};
