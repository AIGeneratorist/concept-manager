import {Authors, Items} from "@/db/db.js";
import {errorToResponse, parseQueryParams} from "@/utils/utils.js";

export const GET = async req => {
	const parseRes = parseQueryParams(req, Items);
	if (parseRes.error) {
		return Response.json(parseRes, {status: 400});
	}

	try {
		const {rows, count} = await Items.findAndCountAll({
			...parseRes.data,
			include: Authors
		});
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

		const item = await Items.create(body);
		return Response.json(item);
	} catch (err) {
		return errorToResponse(err);
	}
};
