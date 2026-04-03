"use server";

import {Authors, Concepts, Items, ItemsConcepts} from "@/db/db.js";
import {errorToDbResult} from "@/utils/utils.js";

export async function getOrAddICAssociationRow(itemId, conceptId, data) {
	const parsedItemId = parseInt(itemId);
	if (isNaN(parsedItemId)) {
		return {error: "Invalid item ID", status: 404};
	}

	const parsedConceptId = parseInt(conceptId);
	if (isNaN(parsedConceptId)) {
		return {error: "Invalid concept ID", status: 404};
	}

	try {
		const [associationRow] = await ItemsConcepts.findOrCreate({
			where: {
				itemId: parsedItemId,
				conceptId: parsedConceptId
			},
			defaults: {
				...data,
				itemId: parsedItemId,
				conceptId: parsedConceptId
			}
		});
		return {data: associationRow};
	} catch (err) {
		return errorToDbResult(err);
	}
}

export async function getICAssociationRow(itemId, conceptId) {
	const parsedItemId = parseInt(itemId);
	if (isNaN(parsedItemId)) {
		return {error: "Invalid item ID", status: 404};
	}

	const parsedConceptId = parseInt(conceptId);
	if (isNaN(parsedConceptId)) {
		return {error: "Invalid concept ID", status: 404};
	}

	try {
		const item = await Items.findByPk(parsedItemId, {include: Authors});
		if (!item) {
			return {error: "Item not found", status: 404};
		}

		const concept = await Concepts.findByPk(parsedConceptId);
		if (!concept) {
			return {error: "Concept not found", status: 404};
		}

		const associationRow = await ItemsConcepts.findOne({
			where: {itemId: parsedItemId, conceptId: parsedConceptId}
		});
		if (!associationRow) {
			return {error: "Association row not found", status: 404};
		}

		return {data: {association: associationRow, item, concept}};
	} catch (err) {
		return errorToDbResult(err);
	}
}

export async function updateICAssociationRow(itemId, conceptId, data) {
	const parsedItemId = parseInt(itemId);
	if (isNaN(parsedItemId)) {
		return {error: "Invalid item ID", status: 404};
	}

	const parsedConceptId = parseInt(conceptId);
	if (isNaN(parsedConceptId)) {
		return {error: "Invalid concept ID", status: 404};
	}

	delete data.itemId;
	delete data.conceptId;

	try {
		const tempAssociationRow = ItemsConcepts.build(data);
		if (!tempAssociationRow.changed()) {
			return {error: "Invalid field name(s)", status: 400};
		}

		const [updatedCount] = await ItemsConcepts.update(data, {
			where: {itemId: parsedItemId, conceptId: parsedConceptId}
		});
		if (updatedCount == 0) {
			return {error: "Item, concept, or association row not found", status: 404};
		}

		return {error: null};
	} catch (err) {
		return errorToDbResult(err);
	}
}

export async function deleteICAssociationRow(itemId, conceptId) {
	const parsedItemId = parseInt(itemId);
	if (isNaN(parsedItemId)) {
		return {error: "Invalid item ID", status: 404};
	}

	const parsedConceptId = parseInt(conceptId);
	if (isNaN(parsedConceptId)) {
		return {error: "Invalid concept ID", status: 404};
	}

	try {
		const deletedCount = await ItemsConcepts.destroy({
			where: {itemId: parsedItemId, conceptId: parsedConceptId}
		});
		if (deletedCount == 0) {
			return {error: "Item, concept, or association row not found", status: 404};
		}
		return {error: null};
	} catch (err) {
		return errorToDbResult(err);
	}
}

// Functions for client
export async function getOrAddICAssociationRowFromClient(itemId, conceptId, data) {
	const dbRes = await getOrAddICAssociationRow(itemId, conceptId, data);
	if (dbRes.error) {
		return dbRes;
	}

	return {data: dbRes.data.toJSON()};
}
