import {getRandomConcept} from "@/db/concepts.js";
import {dbResultToResponse} from "@/utils/utils.js";

export const GET = async () => {
	const dbRes = await getRandomConcept();
	return dbResultToResponse(dbRes);
};
