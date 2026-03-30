import {Concepts} from "@/db/db.js";
import {errorToResponse} from "@/utils/utils.js";

export const GET = async req => {
	const rawPage = req.nextUrl.searchParams.get("page");
	let page;
	if (rawPage) {
		page = parseInt(rawPage);
		if (isNaN(page) || page < 1) {
			return Response.json({error: "Invalid page"}, {status: 400});
		}
	} else {
		page = 1;
	}

	const rawLimit = req.nextUrl.searchParams.get("limit");
	let limit;
	if (rawLimit) {
		limit = parseInt(rawLimit);
		if (isNaN(limit) || limit < 1) {
			return Response.json({error: "Invalid limit"}, {status: 400});
		}
	} else {
		limit = 25;
	}

	const rawSort = req.nextUrl.searchParams.get("sort");
	let sortField;
	let sortOrder;
	if (rawSort) {
		if (rawSort.endsWith("Desc")) {
			sortField = rawSort.slice(0, -4);
			sortOrder = "DESC";
		} else if (rawSort.endsWith("Asc")) {
			sortField = rawSort.slice(0, -3);
			sortOrder = "ASC";
		} else {
			sortField = rawSort;
			sortOrder = "ASC";
		}

		const attributes = Concepts.getAttributes();
		if (!attributes[sortField]) {
			return Response.json({error: "Invalid sort field"}, {status: 400});
		}
	} else {
		sortField = "createdAt";
		sortOrder = "DESC";
	}

	try {
		const {rows, count} = await Concepts.findAndCountAll({
			limit,
			offset: (page - 1) * limit,
			order: [[sortField, sortOrder]]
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

		const concept = await Concepts.create(body);
		return Response.json(concept);
	} catch (err) {
		return errorToResponse(err);
	}
};
