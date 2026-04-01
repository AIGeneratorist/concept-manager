import {Authors, Concepts, Items, ItemsConcepts} from "@/db/db.js";
import {errorToResponse} from "@/utils/utils.js";

export const GET = async (req, {params}) => {
	const {id, cid} = await params;

	const parsedItemId = parseInt(id);
	if (isNaN(parsedItemId)) {
		return Response.json({error: "Invalid item ID"}, {status: 404});
	}

	const parsedConceptId = parseInt(cid);
	if (isNaN(parsedConceptId)) {
		return Response.json({error: "Invalid concept ID"}, {status: 404});
	}

	try {
		const item = await Items.findByPk(parsedItemId, {include: Authors});
		if (!item) {
			return Response.json({error: "Item not found"}, {status: 404});
		}

		const concept = await Concepts.findByPk(parsedConceptId);
		if (!concept) {
			return Response.json({error: "Concept not found"}, {status: 404});
		}

		const associationRow = await ItemsConcepts.findOne({
			where: {itemId: parsedItemId, conceptId: parsedConceptId}
		});
		if (!associationRow) {
			return Response.json({error: "Association row not found"}, {status: 404});
		}

		return Response.json({association: associationRow, item, concept});
	} catch (err) {
		return errorToResponse(err);
	}
};

export const PUT = async (req, {params}) => {
	const {id, cid} = await params;

	const parsedItemId = parseInt(id);
	if (isNaN(parsedItemId)) {
		return Response.json({error: "Invalid item ID"}, {status: 404});
	}

	const parsedConceptId = parseInt(cid);
	if (isNaN(parsedConceptId)) {
		return Response.json({error: "Invalid concept ID"}, {status: 404});
	}

	try {
		const body = await req.json();

		const [associationRow] = await ItemsConcepts.findOrCreate({
			where: {
				itemId: parsedItemId,
				conceptId: parsedConceptId
			},
			defaults: {
				...body,
				itemId: parsedItemId,
				conceptId: parsedConceptId
			}
		});
		return Response.json(associationRow);
	} catch (err) {
		return errorToResponse(err);
	}
};

export const PATCH = async (req, {params}) => {
	const {id, cid} = await params;

	const parsedItemId = parseInt(id);
	if (isNaN(parsedItemId)) {
		return Response.json({error: "Invalid item ID"}, {status: 404});
	}

	const parsedConceptId = parseInt(cid);
	if (isNaN(parsedConceptId)) {
		return Response.json({error: "Invalid concept ID"}, {status: 404});
	}

	try {
		const body = await req.json();
		delete body.itemId;
		delete body.conceptId;

		const tempAssociationRow = ItemsConcepts.build(body);
		if (!tempAssociationRow.changed()) {
			return Response.json({error: "Invalid field name(s)"}, {status: 400});
		}

		const [updatedCount] = await ItemsConcepts.update(body, {
			where: {itemId: parsedItemId, conceptId: parsedConceptId}
		});
		if (updatedCount == 0) {
			return Response.json({error: "Item, concept, or association row not found"}, {status: 404});
		}

		return new Response();
	} catch (err) {
		return errorToResponse(err);
	}
};

export const DELETE = async (req, {params}) => {
	const {id, cid} = await params;

	const parsedItemId = parseInt(id);
	if (isNaN(parsedItemId)) {
		return Response.json({error: "Invalid item ID"}, {status: 404});
	}

	const parsedConceptId = parseInt(cid);
	if (isNaN(parsedConceptId)) {
		return Response.json({error: "Invalid concept ID"}, {status: 404});
	}

	try {
		const deletedCount = await ItemsConcepts.destroy({
			where: {itemId: parsedItemId, conceptId: parsedConceptId}
		});
		if (deletedCount == 0) {
			return Response.json({error: "Item, concept, or association row not found"}, {status: 404});
		}
		return new Response();
	} catch (err) {
		return errorToResponse(err);
	}
};
