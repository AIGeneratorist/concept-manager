"use server";

import {Authors, Concepts, Items} from "@/db/db.js";
import {errorToDbResult, parseQueryParams} from "@/utils/utils.js";

export async function addItem(data) {
	if (!data.name && data.name !== undefined) {
		return {error: "Missing name", status: 400};
	}

	try {
		const item = await Items.create(data);
		return {data: item};
	} catch (err) {
		return errorToDbResult(err);
	}
}

export async function getItems(options) {
	const parseRes = parseQueryParams(options, Items);
	if (parseRes.error) {
		return {error: parseRes.error, status: 400};
	}

	try {
		const {rows, count} = await Items.findAndCountAll({
			...parseRes.data,
			include: Authors
		});
		return {data: {results: rows, count}};
	} catch (err) {
		return errorToDbResult(err);
	}
}

export async function getItem(id) {
	const parsedId = parseInt(id);
	if (isNaN(parsedId)) {
		return {error: "Invalid ID", status: 404};
	}

	try {
		const item = await Items.findByPk(parsedId, {include: [Authors, Concepts]});
		if (!item) {
			return {error: "Item not found", status: 404};
		}

		item.concepts.sort((a, b) => b.conceptId - a.conceptId);

		return {data: item};
	} catch (err) {
		return errorToDbResult(err);
	}
}

export async function updateItem(id, data) {
	const parsedId = parseInt(id);
	if (isNaN(parsedId)) {
		return {error: "Invalid ID", status: 404};
	}

	if (!data.name && data.name !== undefined) {
		return {error: "Missing name", status: 400};
	}

	try {
		const tempItem = Items.build(data);
		if (!tempItem.changed()) {
			return {error: "Invalid field name(s)", status: 400};
		}

		const [updatedCount] = await Items.update(data, {where: {itemId: parsedId}});
		if (updatedCount == 0) {
			return {error: "Item not found", status: 404};
		}

		return {error: null};
	} catch (err) {
		return errorToDbResult(err);
	}
}

export async function deleteItem(id) {
	const parsedId = parseInt(id);
	if (isNaN(parsedId)) {
		return {error: "Invalid ID", status: 404};
	}

	try {
		const deletedCount = await Items.destroy({where: {itemId: parsedId}});
		if (deletedCount == 0) {
			return {error: "Item not found", status: 404};
		}
		return {error: null};
	} catch (err) {
		return errorToDbResult(err);
	}
}

// Functions for client
export async function addItemFromClient(data) {
	const dbRes = await addItem(data);
	if (dbRes.error) {
		return dbRes;
	}

	return {data: dbRes.data.toJSON()};
}
