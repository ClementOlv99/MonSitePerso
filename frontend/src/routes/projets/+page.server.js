const CACHE_MS = 10 * 60 * 1000; // 10 minutes
let cache = null;                // { projects, time }

const GITHUB_USER = 'ClementOlv99';
const USER_REPOS_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=pushed&per_page=30`;

// Repos owned by someone else that I worked on: shown only if they are among the most recent
const EXTRA_REPOS = [
	'Hdvbxh7/FRED',
	'PepitoCartelN7/MIAOU',
	'baptdes/CARTEL-web-application'
];

const MAX_PROJECTS = 12;
const HEADERS = { Accept: 'application/vnd.github+json' };

// One extra repo: GET /repos/{owner}/{name}. Returns null if it fails, so one missing repo
// (renamed, made private, rate limit...) does not break the whole page.
async function fetchExtraRepo(fetch, fullName) {
	try {
		const response = await fetch(`https://api.github.com/repos/${fullName}`, { headers: HEADERS });
		if (!response.ok) {
			console.error('GitHub error for', fullName, response.status);
			return null;
		}
		return await response.json();
	} catch (err) {
		console.error('GitHub unreachable for', fullName, err);
		return null;
	}
}

function toProject(project) {
	return {
		id: project.id,
		name: project.name,
		description: project.description,
		url: project.html_url,
		language: project.language,
		stars: project.stargazers_count,
		topics: project.topics ?? [],
		pushedAt: project.pushed_at,
		owner: project.owner.login
	};
}

export async function load({ fetch }) {

	if (cache && Date.now() - cache.time < CACHE_MS) {
		return { projects: cache.projects, failed: false };
	}

	let response;
	let extras;

	try {
		// The 4 requests leave at the same time instead of one after the other
		[response, extras] = await Promise.all([
			fetch(USER_REPOS_URL, { headers: HEADERS }),
			Promise.all(EXTRA_REPOS.map((fullName) => fetchExtraRepo(fetch, fullName)))
		]);
	} catch (err) {
		// Network failure: no internet, DNS…
		console.error('GitHub unreachable:', err);
		return { projects: [], failed: true };
	}

	if (!response.ok) {
		// 403/429 = rate limit, 404 = wrong username
		console.error('GitHub error', response.status, await response.text());
		return { projects: [], failed: true };
	}

	const own = (await response.json()).filter((project) => !project.fork);

	const seen = new Set();
	const projects = [...own, ...extras.filter(Boolean)]
		.filter((project) => !project.archived)
		.filter((project) => !seen.has(project.id) && seen.add(project.id)) // no duplicates
		.sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))            // most recent first
		.slice(0, MAX_PROJECTS)
		.map(toProject);

	cache = { projects, time: Date.now() };
	return { projects, failed: false };
}