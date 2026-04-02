import Sequelize from "sequelize";
import {Concepts} from "@/db/db.js";
import {errorToResponse, parseQueryParams, parseSearchQuery} from "@/utils/utils.js";

export const GET = async (req, {params}) => {
	const {query} = await params;
	const {filters, defaultFilterWords} = parseSearchQuery(query, Concepts);
	if (Object.keys(filters).length == 0 && defaultFilterWords.length == 0) {
		return Response.json({results: [], count: 0});
	}

	const parseRes = parseQueryParams(req, Concepts);
	if (parseRes.error) {
		return Response.json(parseRes, {status: 400});
	}

	try {
		const {rows, count} = await Concepts.findAndCountAll({
			...parseRes.data,
			where: {
				...filters,
				name: {
					[Sequelize.Op.iLike]: `%${defaultFilterWords.join("_")}%`
				}
			}
		});
		return Response.json({results: rows, count});
	} catch (err) {
		return errorToResponse(err);
	}
};
