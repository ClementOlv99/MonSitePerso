
<svelte:head>
    <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>📚</text></svg>" />
    <title>Mes Recherches</title>
</svelte:head>

<h1> Mes publications : </h1>

<h2> Ça arrive </h2>

<h1> Ma Thèse : </h1>

<section class="grid">

    <article class="box">
        
            <h2><a href="https://theses.fr/s448954" target="_blank" rel="noopener noreferrer"> Écosystème d'agents neuronaux de méthodes formelles pour la vérification autonome de systèmes complexes </a></h2>

    </article>


</section>




<style>
    h1, h2 {
        text-align: center;
    }

    h1 {
        margin-top:75px;
    }

    h1.bigtitle {
        font-size: clamp(2rem, 8vw, 50px);
        margin-top:75px;
    }

    h2.inbox {
        text-align:left
    }
    
    h2.subtitle {
        margin-top:75px;
        max-width: 800px;
        margin-inline: auto;
        padding-inline: 1rem;
    }

    h3.center {
        text-align: center;
        max-width: 900px;
        margin-inline: auto;
        padding-inline: 1rem;
    }

    .grid {
        display:grid;
        grid-template-columns: 1fr;
        gap: 12px;
        margin-top: 40px;
        margin-left: 40px;
        margin-right: 40px;
        max-width: 1000px;
        margin: 40px auto 0;
        padding: 0 40px;
    }

.multigrid {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;   /* centers each row */
    gap: 12px;
    max-width: 1000px;
    margin: 40px auto 0;
    padding: 0 40px;
}

.multigrid .sbox { flex-grow: 2;}

    .box {
        border:2px  solid  var(--accent);
        padding:10px;
        border-radius:10px;
        background: var(--elements) ;
        position:relative
        }

    .logo {
        position:absolute;
        top:20px;
        right:20px;
        height:80px;
        width:auto;
        border-style: solid;
        border-width: 2px;
        border-color: var(--accent);
        border-radius: 15px;
        transition: transform 0.2s ease, border-color 0.5s ease;
    }

    .logo:hover {
        transform: translateY(-4px);
        border-color:var(--text);
        
    }

    .sbox {
        border:2px  solid  var(--accent);
        padding:10px;
        border-radius:10px;
        background: var(--elements) ;
        position:relative
    }

        /* ---------- Téléphone ---------- */
    @media (max-width: 700px) {
        .grid,
        .multigrid {
            padding: 0 1rem;
        }

        /* Le logo ne flotte plus par-dessus le titre : il passe au-dessus */
        .logo {
            position: static;
            display: block;
            height: 60px;
            margin-bottom: 0.5rem;
        }

        h1 {
            margin-top: 50px;
        }
    }
</style>