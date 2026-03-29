import {Concepts} from "@/db/db.js";

export const GET = async () => {
	try {
		const concepts = await Concepts.findAll();
		return Response.json(concepts);
	} catch (err) {
		return Response.json({error: `Server error: ${err}`}, {status: 500});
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
		return Response.json({error: `Server error: ${err}`}, {status: 500});
	}
};
