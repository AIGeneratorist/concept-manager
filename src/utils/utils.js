import Sequelize, {DatabaseError, ForeignKeyConstraintError} from "sequelize";

export function parseQueryParams({page: rawPage, limit: rawLimit, sort: rawSort}, model) {
	let options = {};

	let page;
	if (rawPage != undefined) {
		page = parseInt(rawPage);
		if (isNaN(page) || page < 1) {
			return {error: "Invalid page"};
		}
	} else {
		page = 1;
	}

	let limit;
	if (rawLimit != undefined) {
		limit = parseInt(rawLimit);
		if (isNaN(limit) || limit < 1) {
			return {error: "Invalid limit"};
		}
	} else {
		limit = 25;
	}

	if (rawSort) {
		let sortField;
		let sortOrder;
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

		const attributes = model.getAttributes();
		let sortProps = attributes[sortField];
		if (sortProps) {
			options.order = [[sortField, sortOrder]];
		} else {
			const specialSort = model.specialSorts?.find(ss => ss.name == sortField);
			if (!specialSort) {
				return {error: "Invalid sort field"};
			}

			sortProps = specialSort;
			options = specialSort.getOptions(sortOrder);
		}

		if (
			options.order[0][options.order[0].length - 1] == "DESC" &&
			!sortProps.primaryKey &&
			sortProps.allowNull != false
		) {
			options.order[0][options.order[0].length - 1] = "DESC NULLS LAST";
		}
	} else {
		options.order = [["createdAt", "DESC"]];
	}

	return {
		data: {
			...options,
			limit,
			offset: (page - 1) * limit
		}
	};
}

export function parseSearchQuery(query, model) {
	const attributes = model.getAttributes();

	const filters = {};
	const defaultFilterWords = [];

	const queryRegex = /(\w+):(?:"(.+?)"|(\S+))|(\S+)/g;
	let match;
	while (match = queryRegex.exec(query)) { // eslint-disable-line no-cond-assign
		const operator = match[1];
		if (operator) {
			const foundAttribute = attributes[operator];
			if (foundAttribute) {
				if (match[3] == "null") {
					filters[operator] = {[Sequelize.Op.is]: null};
				} else {
					const keywords = match[2] || match[3];
					if (foundAttribute.type instanceof Sequelize.INTEGER) {
						filters[operator] = parseInt(keywords);
					} else if (foundAttribute.type instanceof Sequelize.STRING) {
						filters[operator] = {
							[Sequelize.Op.iLike]: `%${keywords.replace(/([%_])/g, "\\$1")}%`
						};
					}
				}
			}
		} else {
			defaultFilterWords.push(match[4].replace(/([%_])/g, "\\$1"));
		}
	}

	return {filters, defaultFilterWords};
}

export function errorToDbResult(err) {
	if (err instanceof ForeignKeyConstraintError) {
		return {error: `Foreign key constraint error: ${err}`, status: 400};
	}
	if (err instanceof DatabaseError && err.message.startsWith("invalid input syntax")) {
		return {error: `Invalid field value: ${err}`, status: 400};
	}
	return {error: `Server error: ${err}`, status: 500};
}

export function dbResultToResponse(dbRes) {
	if (dbRes.data) {
		return Response.json(dbRes.data);
	}
	if (dbRes.error) {
		return Response.json({error: dbRes.error}, {status: dbRes.status});
	}
	return new Response();
}
