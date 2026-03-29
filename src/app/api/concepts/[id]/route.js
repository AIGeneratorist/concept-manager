import {Concepts} from "@/db/db.js";

export const GET = async (req, {params}) => {
	const {id} = await params;
	const concept = await Concepts.findByPk(id);
	return Response.json(concept);
};

export const PATCH = async (req, {params}) => {
	const {id} = await params;
	const body = await req.json();

	if (!body.name && body.name !== undefined) {
		return Response.json({error: "Missing name"}, {status: 400});
	}

	await Concepts.update(body, {where: {conceptId: id}});

	return new Response();
};

export const DELETE = async (req, {params}) => {
	const {id} = await params;
	await Concepts.destroy({where: {conceptId: id}});
	return new Response();
};
