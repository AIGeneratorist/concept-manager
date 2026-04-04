"use server";

import {fn, Op} from "sequelize";
import {Authors, Concepts, Items} from "@/db/db.js";
import {errorToDbResult, parseQueryParams, parseSearchQuery} from "@/utils/utils.js";

export async function addConcept(data) {
	if (!data.name && data.name !== undefined) {
		return {error: "Missing name", status: 400};
	}

	try {
		const concept = await Concepts.create(data);
		return {data: concept};
	} catch (err) {
		return errorToDbResult(err);
	}
}

export async function getConcepts(options) {
	const parseRes = parseQueryParams(options, Concepts);
	if (parseRes.error) {
		return {error: parseRes.error, status: 400};
	}

	try {
		const {rows, count} = await Concepts.findAndCountAll(parseRes.data);
		return {data: {results: rows, count}};
	} catch (err) {
		return errorToDbResult(err);
	}
}

export async function getConcept(id) {
	const parsedId = parseInt(id);
	if (isNaN(parsedId)) {
		return {error: "Invalid ID", status: 404};
	}

	try {
		const concept = await Concepts.findByPk(parsedId, {
			include: {model: Items, include: Authors}
		});
		if (!concept) {
			return {error: "Concept not found", status: 404};
		}

		concept.items.sort((a, b) => b.itemId - a.itemId);

		return {data: concept};
	} catch (err) {
		return errorToDbResult(err);
	}
}

export async function getRandomConcept() {
	try {
		const concept = await Concepts.findOne({
			order: [fn("RANDOM")],
			include: Items
		});
		if (!concept) {
			return {error: "No concepts found", status: 404};
		}
		return {data: concept};
	} catch (err) {
		return errorToDbResult(err);
	}
}

export async function searchConcepts(query, options) {
	const {filters, defaultFilterWords} = parseSearchQuery(query, Concepts);
	if (Object.keys(filters).length == 0 && defaultFilterWords.length == 0) {
		return {data: {results: [], count: 0}};
	}

	const parseRes = parseQueryParams(options, Concepts);
	if (parseRes.error) {
		return {error: parseRes.error, status: 400};
	}

	try {
		const {rows, count} = await Concepts.findAndCountAll({
			...parseRes.data,
			where: {
				...filters,
				name: {
					[Op.iLike]: `%${defaultFilterWords.join("_")}%`
				}
			}
		});
		return {data: {results: rows, count}};
	} catch (err) {
		return errorToDbResult(err);
	}
}

export async function updateConcept(id, data) {
	const parsedId = parseInt(id);
	if (isNaN(parsedId)) {
		return {error: "Invalid ID", status: 404};
	}

	if (!data.name && data.name !== undefined) {
		return {error: "Missing name", status: 400};
	}

	try {
		const tempConcept = Concepts.build(data);
		if (!tempConcept.changed()) {
			return {error: "Invalid field name(s)", status: 400};
		}

		const [updatedCount] = await Concepts.update(data, {where: {conceptId: parsedId}});
		if (updatedCount == 0) {
			return {error: "Concept not found", status: 404};
		}

		return {error: null};
	} catch (err) {
		return errorToDbResult(err);
	}
}

export async function deleteConcept(id) {
	const parsedId = parseInt(id);
	if (isNaN(parsedId)) {
		return {error: "Invalid ID", status: 404};
	}

	try {
		const deletedCount = await Concepts.destroy({where: {conceptId: parsedId}});
		if (deletedCount == 0) {
			return {error: "Concept not found", status: 404};
		}
		return {error: null};
	} catch (err) {
		return errorToDbResult(err);
	}
}

// Functions for client
export async function addConceptFromClient(data) {
	const dbRes = await addConcept(data);
	if (dbRes.error) {
		return dbRes;
	}

	return {data: dbRes.data.toJSON()};
}

export async function getRandomConceptFromClient() {
	const dbRes = await getRandomConcept();
	if (dbRes.error) {
		return dbRes;
	}

	return {data: dbRes.data.toJSON()};
}
