// En production (node build), il n'y a plus le proxy de Vite : ce hook le remplace.
// Le navigateur appelle /api/... sur le même domaine, SvelteKit transmet à Spring sur la Pi.
// En dev (vite dev), le proxy de vite.config.js intercepte /api avant d'arriver ici.

const BACKEND = 'http://127.0.0.1:8080';

// Écritures autorisées depuis Internet. Les POST du scraper (/api/races, /api/participation)
// restent internes à la Pi : le scraper parle directement à Spring sur 127.0.0.1:8080.
const ALLOWED_POST = new Set(['/api/scores']);

/** @type {import('@sveltejs/kit').Handle} */
export async function handle({ event, resolve }) {
	const { pathname, search } = event.url;

	if (pathname !== '/api' && !pathname.startsWith('/api/')) {
		return resolve(event);
	}

	const method = event.request.method;
	const allowed =
		method === 'GET' || method === 'HEAD' || (method === 'POST' && ALLOWED_POST.has(pathname));

	if (!allowed) {
		return new Response('Not found', { status: 404 });
	}

	const headers = new Headers({ accept: event.request.headers.get('accept') ?? '*/*' });
	const contentType = event.request.headers.get('content-type');
	if (contentType) headers.set('content-type', contentType);

	let backendResponse;
	try {
		backendResponse = await fetch(BACKEND + pathname + search, {
			method,
			headers,
			body: method === 'POST' ? await event.request.arrayBuffer() : undefined
		});
	} catch (err) {
		console.error('Backend unreachable:', err);
		return new Response('Backend unavailable', { status: 502 });
	}

	// On ne recopie que le type de contenu : fetch a déjà décompressé la réponse,
	// renvoyer content-encoding ou content-length casserait la page.
	return new Response(backendResponse.body, {
		status: backendResponse.status,
		headers: {
			'content-type': backendResponse.headers.get('content-type') ?? 'application/json'
		}
	});
}

