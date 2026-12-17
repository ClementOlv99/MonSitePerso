<script>
    let {data} = $props();

    const rtf = new Intl.RelativeTimeFormat('fr', {numeric : 'auto'})

    function timeAgo(iso) {
	    const days = Math.round((new Date(iso) - Date.now()) / 86_400_000);
	    if (days > -30) return rtf.format(days, 'day');
	    if (days > -365) return rtf.format(Math.round(days / 30), 'month');
	    return rtf.format(Math.round(days / 365), 'year');
}
</script>

<svelte:head>
    <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'> 🛠️ </text></svg>" />
    <title>Mes Projets</title>
</svelte:head>

<main class="projets">
	<h1> Mes projets récents </h1>
    <div class="grid">
        {#each data.projects as project (project.id)}
        <a class="card" href={project.url} target="_blank" rel="noopener noreferrer">
			<h2>{project.name}</h2>
			<p class="description">{project.description ?? 'Pas de description'}</p>
            <div class="meta">
	            {#if project.language}
		            <span>{project.language}</span>
	            {/if}
                |
	            <span class="date">{timeAgo(project.pushedAt)}</span>
</div>
		</a>
        {:else}
            {#if data.failed}
	            <p class="hint">Impossible de charger les projets depuis GitHub pour le moment.</p>
            {/if}
        {/each}
    </div>
    <h3> <a href="https://github.com/ClementOlv99?tab=repositories" target="_blank" rel="noopener noreferrer">Si vous voulez voir le reste des projets</a> </h3>
</main>




<style>
	.projets {
		max-width: 1100px;
		margin: 0 auto;
		padding: 1rem;
	}

    .grid {
        margin-top: 50px;
        display:grid;
        grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr));
        gap: 1rem
    }

    .card {

	display: flex;
	flex-direction: column;
	gap: 0.5rem;
	padding: 1rem 1.25rem;
	border: 2px solid var(--accent);
	border-radius: 8px;
	background: var(--elements);
	color: inherit;
	text-decoration: none;
	transition: border-color 0.15s, transform 0.15s;
    min-height: 150px;
}

h1 {
    margin-top: 25px;
    text-align: center;
    font-size: clamp(2rem, 8vw, 50px);
}

.card:hover {
	border-color: var(--text);
	transform: translateY(-4px);
}

.card h2 {
	margin: 0;
	font-size: 1.1rem;
	color: var(--link);
	overflow-wrap: anywhere;
}

h2, p {
    text-align: center;
}

h3 {
    margin-top:50px;
    text-align:center;
    font-size:150%;
}

.description {
	margin: 0;
	color: var(--text-muted);
	flex-grow: 1;
}

/* ---------- Téléphone ---------- */
@media (max-width: 700px) {
	.projets {
		padding: 1rem;
	}

	.grid {
		margin-top: 30px;
	}
}



</style>