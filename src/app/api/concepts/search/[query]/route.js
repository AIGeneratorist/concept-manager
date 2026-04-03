import {searchConcepts} from "@/db/concepts.js";
import {dbResultToResponse} from "@/utils/utils.js";

export const GET = async (req, {params}) => {
	const {query} = await params;
	const dbRes = await searchConcepts(query, {
		page: req.nextUrl.searchParams.get("page"),
		limit: req.nextUrl.searchParams.get("limit"),
		sort: req.nextUrl.searchParams.get("sort")
	});
	return dbResultToResponse(dbRes);
};
