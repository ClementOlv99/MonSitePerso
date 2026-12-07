<script>
  import '../app.css';
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	let { children } = $props();

	// Liens affichés dans le header
	const PAGES = [
		{ href: '/info', label: 'Plus sur moi' },
		{ href: '/recherches', label: 'Recherches' },
		{ href: '/projets', label: 'Projets' },
		{ href: '/recommendations', label: 'Recommandations' },
		{ href: '/calendrier_cycliste', label: 'Calendrier' }
	];

	let isHome = $derived(page.url.pathname === '/');

	// Menu burger : refermé à chaque changement de page
	let menuOpen = $state(false);
	afterNavigate(() => (menuOpen = false));

	// Le burger remplace les liens dès qu'ils ne tiennent plus sur une seule ligne.
	// On mesure une copie invisible des liens (toujours sur une ligne) et on la compare
	// à la place disponible dans la colonne de droite du header.
	/** @type {HTMLElement | undefined} */
	let header = $state();
	/** @type {DOMRectReadOnly | undefined} */
	let headerRect = $state(); // taille du header sans le padding
	let headerWidth = $derived(headerRect?.width ?? 0);
	let nameWidth = $state(0);
	let linksWidth = $state(0);

	let compact = $derived.by(() => {
		if (!header || headerWidth === 0) return false;
		const gap = parseFloat(getComputedStyle(header).columnGap) || 0;
		// grille "1fr auto 1fr" : les deux colonnes de côté se partagent ce que le nom laisse
		const available = (headerWidth - nameWidth - 2 * gap) / 2;
		return linksWidth > available;
	});

	// Ne plus afficher le menu ouvert si on repasse en mode large
	$effect(() => {
		if (!compact) menuOpen = false;
	});

	/** @param {string} href */
	function current(href) {
		return page.url.pathname.startsWith(href) ? 'page' : undefined;
	}
  import '@fontsource-variable/asap';
  import '@fontsource/varela-round';
  import '@fontsource/lato'; // 400 (Regular)
  import '@fontsource/lato/700.css'; // 700 (Bold)
</script>


<svelte:window onkeydown={(e) => { if (e.key === 'Escape') menuOpen = false; }} />

<header
  class="top-bar"
  class:compact
  class:measured={headerWidth > 0}
  bind:this={header}
  bind:contentRect={headerRect}
>
  <a href="/" class="logo" aria-current={isHome ? 'page' : undefined}>Accueil</a>

  <span class="Name" bind:clientWidth={nameWidth}> Site de Louis-Clément Olivier </span>
  <button
    type="button"
    class="burger"
    aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
    aria-expanded={menuOpen}
    aria-controls="main-nav"
    onclick={() => (menuOpen = !menuOpen)}
  >
    <span></span><span></span><span></span>
  </button>

  <nav id="main-nav" class="main-nav" class:open={menuOpen}>
    {#each PAGES as p (p.href)}
      <a href={p.href} aria-current={current(p.href)}>{p.label}</a>
    {/each}
    <a href="/contact" aria-current={current('/contact')}>Contact</a>
  </nav>

  <!-- Copie invisible des liens, sur une ligne, uniquement pour mesurer leur largeur -->
  <!-- Le conteneur la découpe : sinon, plus large que l'écran, elle rend la page scrollable horizontalement -->
  <div class="measure-clip" aria-hidden="true">
    <div class="measure" bind:clientWidth={linksWidth}>
      {#each [...PAGES, { href: '/contact', label: 'Contact' }] as p (p.href)}
        <span>{p.label}</span>
      {/each}
    </div>
  </div>
</header>



<main>
{@render children()}
</main>



<footer class="bottom-bar">
  <p>© {new Date().getFullYear()} Louis-Clément Olivier</p>
  <nav>
    <a href="https://github.com/ClementOlv99/MonSitePerso" target="_blank" rel="noopener noreferrer">Site entièrement fait par moi</a>
  </nav>
</footer>

<style>
        :global(body) {
                background-color: #3B3B3B;
                color: white;
                margin: 0;  
                font-family: 'Lato', sans-serif;
                min-height: 100vh;
                display: flex;
                flex-direction: column;
        }

        :global(a) {
                color: #8ab4f8;  
                transition: color 0.2s ease;
        }
        .top-bar a[aria-current='page'] {
          font-weight: bold;
          text-decoration-thickness: 2px;
          text-underline-offset: 4px;
          color: white;
        }

        :global(a:hover) {
          color:#734F96;
        }

        .bottom-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  margin-top: 75px;
  background-color: #4B3B61;   

}

main {
  flex: 1;              
}

.bottom-bar p {
  margin: 0;
}
        
  .top-bar {
    position: sticky;
    top: 0;
    /* 3 colonnes : les deux côtés font toujours la même largeur, donc le nom reste centré */
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    column-gap: 1.5rem;
    padding: 1rem 2rem;
    background-color: #4B3B61;
    color: white;
    z-index: 50;
    font-size: 1.2rem;
  }

  .top-bar .logo {
    justify-self: start;
  }

    nav {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 0.5rem 1.5rem;
  }

  .main-nav {
    grid-column: 3;
  }

  /* Tant que la mesure n'est pas faite (rendu serveur), on ne sait pas quel mode afficher */
  .top-bar:not(.measured) .main-nav {
    visibility: hidden;
  }

  /* Copie des liens servant uniquement à mesurer : même police et même écart que la nav */
  .measure-clip {
    position: absolute;
    inset: 0;
    overflow: hidden;
    visibility: hidden;
    pointer-events: none;
  }

  .measure {
    position: absolute;
    top: 0;
    left: 0;
    width: max-content;
    display: flex;
    gap: 1.5rem;
    white-space: nowrap;
    font-weight: bold; /* le lien actif est en gras : on prend la largeur maximale */
    visibility: hidden;
    pointer-events: none;
  }

  /* Bouton burger : caché tant que les liens tiennent sur une ligne */
  .burger {
    display: none;
    grid-column: 3;
    justify-self: end;
    flex-direction: column;
    justify-content: space-between;
    width: 1.8rem;
    height: 1.4rem;
    padding: 0;
    border: none;
    background: none;
    cursor: pointer;
  }

  .burger span {
    display: block;
    height: 3px;
    border-radius: 2px;
    background: white;
  }

  /* Les trois barres se transforment en croix quand le menu est ouvert */
  .burger[aria-expanded='true'] span:nth-child(1) {
    transform: translateY(calc(0.7rem - 1.5px)) rotate(45deg);
  }
  .burger[aria-expanded='true'] span:nth-child(2) {
    opacity: 0;
  }
  .burger[aria-expanded='true'] span:nth-child(3) {
    transform: translateY(calc(-0.7rem + 1.5px)) rotate(-45deg);
  }

  /* ---------- Mode compact : les liens ne tiennent plus sur une ligne ---------- */
  .compact .burger {
    display: flex;
  }

  /* Le menu s'ouvre en liste verticale sous le header */
  .compact .main-nav {
    display: none;
    position: absolute;
    /* Sans ça, un élément absolu placé en colonne 3 se positionne par rapport à cette
       colonne (left: 0 = début de la colonne 3) et déborde à droite de l'écran.
       "auto" le positionne par rapport au header entier, padding compris. */
    grid-column: auto;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    gap: 0;
    background-color: #4B3B61;
    border-top: 1px solid #ffffff30;
    box-shadow: 0 6px 12px #0006;
  }

  .compact .main-nav.open {
    display: flex;
  }

  .compact .main-nav a {
    padding: 0.85rem 1rem;
    border-bottom: 1px solid #ffffff18;
    text-decoration: none;
    font-size: 1.1rem;
  }

    .Name {
    text-align: center;
    grid-column: 2;
    font-size: 1.4rem;
    font-weight: bold;
  }

  /* ---------- Téléphone ---------- */
  @media (max-width: 700px) {
    .top-bar {
      padding: 0.75rem 1rem;
      column-gap: 0.75rem;
      font-size: 1rem;
    }

    .Name {
      font-size: 1.1rem;
    }

    .bottom-bar {
      flex-direction: column;   /* les deux textes l'un sous l'autre */
      gap: 0.5rem;
      padding: 1rem;
      margin-top: 40px;
      text-align: center;
    }
  }


</style>