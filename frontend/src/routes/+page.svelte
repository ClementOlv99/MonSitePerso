
<script>
    import qmark from '#lib/assets/qmark.png';
</script>

<svelte:head>
    <link rel="icon" href={qmark} />
    <title>Mon Site</title>
</svelte:head>

<h1> Bienvenue sur mon site </h1>

<h2>
    Actuellement en thèse à l'Institut de Recherche en Informatique de Toulouse (IRIT) dans l'équipe ACADIE. 
</h2>

<section class="grid">

<article class="box">
    <h2> <a href="/info"> Plus Sur Moi </a> </h2>
    <h3>  Mon Parcours, Mes Expériences, Mes Compétences...</h3>
</article>

<article class="box">
    <h2> <a href="/recherches"> Mes Recherches </a> </h2>
    <h3> Ma thèse, Mes publications. </h3>
</article>

<article class="box">
    <h2> <a href="/projets"> Mes Projets Persos </a>  </h2>
    <h3> Parce que je fais des trucs hors du travail parfois </h3>
</article>

<article class="box">
    <h2> <a href="/recommendations">  Recommandations </a></h2>
    <h3> Si vous savez pas quoi faire en ce moment </h3>
</article>

<article class="box">
    <h2>  <a href="/calendrier_cycliste">Calendrier</a> </h2>
    <h3> Pour savoir ce que je vais regarder aujourd'hui </h3>
</article>

<article class="box">
    <h2> <a href="https://clementolv99.github.io/guess-the-mtg-card/web/" target="_blank" rel="noopener noreferrer"> MTGdle </a> </h2>
    <h3> Pour les fans de <a href="https://edhrec.com/games/spellify" target="_blank" rel="noopener noreferrer"> Spellify </a> qui en veulent plus d'un par jour </h3>
</article>

</section>

<style>

    .grid {
        display:grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
        margin-top: 40px;
        margin-left: 150px;
        margin-right: 150px;
    }

    .box {
        border:2px  solid  var(--text);
        padding:3px;
        border-radius:10px;
        background: var(--elements) ;
    }



 h2, h3 {
        text-align:center;
        transition: color 0.2s ease;
    }


    h1 {
        text-align:center;
        font-size: clamp(2rem, 8vw, 50px);
        margin-top:40px;
        
    }

        /* ---------- Téléphone ---------- */
    @media (max-width: 700px) {
        .grid {
            grid-template-columns: 1fr;   /* une seule colonne */
            margin-left: 1rem;
            margin-right: 1rem;
        }

        h2, h3 {
            padding-inline: 1rem;
        }
    }


</style>
