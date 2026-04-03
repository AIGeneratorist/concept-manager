"use server";

import {Authors, Items} from "@/db/db.js";
import {errorToDbResult, parseQueryParams} from "@/utils/utils.js";

export async function addAuthor(data) {
	if (!data.name && data.name !== undefined) {
		return {error: "Missing name", status: 400};
	}

	try {
		const author = await Authors.create(data);
		return {data: author};
	} catch (err) {
		return errorToDbResult(err);
	}
}

export async function getAuthors(options) {
	const parseRes = parseQueryParams(options, Authors);
	if (parseRes.error) {
		return {error: parseRes.error, status: 400};
	}

	try {
		const {rows, count} = await Authors.findAndCountAll(parseRes.data);
		return {data: {results: rows, count}};
	} catch (err) {
		return errorToDbResult(err);
	}
}

export async function getAuthor(id) {
	const parsedId = parseInt(id);
	if (isNaN(parsedId)) {
		return {error: "Invalid ID", status: 404};
	}

	try {
		const author = await Authors.findByPk(parsedId, {
			include: {
				model: Items,
				order: [["createdAt", "DESC"]],
				separate: true
			}
		});
		if (!author) {
			return {error: "Author not found", status: 404};
		}
		return {data: author};
	} catch (err) {
		return errorToDbResult(err);
	}
}

export async function updateAuthor(id, data) {
	const parsedId = parseInt(id);
	if (isNaN(parsedId)) {
		return {error: "Invalid ID", status: 404};
	}

	if (!data.name && data.name !== undefined) {
		return {error: "Missing name", status: 400};
	}

	try {
		const tempAuthor = Authors.build(data);
		if (!tempAuthor.changed()) {
			return {error: "Invalid field name(s)", status: 400};
		}

		const [updatedCount] = await Authors.update(data, {where: {authorId: parsedId}});
		if (updatedCount == 0) {
			return {error: "Author not found", status: 404};
		}

		return {error: null};
	} catch (err) {
		return errorToDbResult(err);
	}
}

export async function deleteAuthor(id) {
	const parsedId = parseInt(id);
	if (isNaN(parsedId)) {
		return {error: "Invalid ID", status: 404};
	}

	try {
		const deletedCount = await Authors.destroy({where: {authorId: parsedId}});
		if (deletedCount == 0) {
			return {error: "Author not found", status: 404};
		}
		return {error: null};
	} catch (err) {
		return errorToDbResult(err);
	}
}

// Functions for client
export async function addAuthorFromClient(data) {
	const dbRes = await addAuthor(data);
	if (dbRes.error) {
		return dbRes;
	}

	return {data: dbRes.data.toJSON()};
}
