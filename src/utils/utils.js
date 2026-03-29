export function errorToResponse(err) {
	return Response.json({error: `Server error: ${err}`}, {status: 500});
}
