import {Concepts} from "@/db/db.js";

export const GET = async () => {
	const concepts = await Concepts.findAll();
	return Response.json(concepts);
};

export const POST = async req => {
	const body = await req.json();
	if (!body.name && body.name !== undefined) {
		return Response.json({error: "Missing name"}, {status: 400});
	}

	const concept = await Concepts.create(body);
	return Response.json(concept);
};
