<script>
    import NII from '#lib/assets/logoinstitution/NII.png';
    import Bradford from '#lib/assets/logoinstitution/bradford.png';
    import N7 from '#lib/assets/logoinstitution/n7.jpg';
    import Barthou from '#lib/assets/logoinstitution/barthou.png';
    import Estourn from '#lib/assets/logoinstitution/estournelles.jpg';
    import IRIT from '#lib/assets/logoinstitution/IRIT.jpg'
</script>

<svelte:head>
    <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>👤</text></svg>" />
    <title>Plus Sur Moi</title>
</svelte:head>




<h1 class="bigtitle"> Mon CV </h1>

<h1> Mes expériences : </h1>

<section class="grid">

<article class="box">

    <a href="https://www.nii.ac.jp/en/"  target="_blank" rel="noopener noreferrer">
        <img class="logo" src={NII} alt=NII>
    </a>
    <h2 class="inbox">Stage à l'Institut National d'Informatique (NII)</h2>
    <h4> 🗺️ Tokyo, Japon </h4>
    <h4> 📆 Mars 2026 - Août 2026 (6 mois) </h4>
    <h3>Stage de recherche sur le sujet : <a href="/Rapport_PFE.pdf"  target="_blank" rel="noopener noreferrer">Calcul de séquent pour preuve d'invariant dans le domaine des voitures autonomes</a> </h3>
</article>    

<article class="box">
    <a href="https://www.bradford.ac.uk/"  target="_blank" rel="noopener noreferrer">
        <img class="logo" src={Bradford} alt=Bradford>
    </a>
    <h2 class="inbox">Stage à l'Université de Bradford</h2>
    <h4> 🗺️ Bradford, Angleterre </h4>
    <h4> 📆 Juin 2025 - Août 2025 (2 mois) </h4>
    <h3>Stage de recherche sur l'utilisation des LLMs comme outil pour détecter des arguments de logique fallacieux dans des textes et discours</h3>
</article>

</section>



<h1> Ma formation : </h1>

<section class="grid">

<article class="box">
    <a href="https://www.irit.fr/"  target="_blank" rel="noopener noreferrer">
        <img class="logo" src={IRIT} alt=IRIT>
    </a>
    <h2 class="inbox"> IRIT (Institut de Recherche en Informatique de Toulouse)</h2>
    <h4> 🗺️ Toulouse, France </h4>
    <h4> 📆 Octobre 2026 - </h4>
    <h3> Doctorat en Informatique </h3>
</article>

<article class="box">
    <a href="https://www.enseeiht.fr/fr/index.html"  target="_blank" rel="noopener noreferrer">
        <img class="logo" src={N7} alt=N7>
    </a>
    <h2 class="inbox">ENSEEIHT</h2>
    <h4> 🗺️ Toulouse, France </h4>
    <h4> 📆 Septembre 2025 - Septembre 2026 </h4>
    <h3>Master de recherche en "Performance in Software, Multimedia and Scientific Computing"</h3>
</article>

<article class="box">

    <a href="https://www.enseeiht.fr/fr/index.html"  target="_blank" rel="noopener noreferrer">
        <img class="logo" src={N7} alt=N7>
    </a>

    <h2 class="inbox">ENSEEIHT</h2>
    <h4> 🗺️ Toulouse, France </h4>
    <h4> 📆 Septembre 2023 - Septembre 2026 </h4>
    <h3>Diplôme d'Ingénieur en Sciences du Numérique à l'École Nationale Supérieure d'Électrotechnique, d'Électronique, d'Informatique, d'Hydraulique et des Télécommunications</h3>
</article>

<article class="box">

    <a href="https://www.lyceelouisbarthou.fr/"  target="_blank" rel="noopener noreferrer">
        <img class="logo" src={Barthou} alt=Barthou>
    </a>

    <h2 class="inbox">Lycée Louis-Barthou</h2>
    <h4> 🗺️ Pau, France </h4>
    <h4> 📆 Septembre 2021 - Juin 2023 </h4>
    <h3>Classe Préparatoire MP (Mathématiques/Physique) Option Informatique</h3>
</article>

<article class="box">

    <a href="https://estournelles-constant.paysdelaloire.e-lyco.fr/informations-pratiques/"  target="_blank" rel="noopener noreferrer">
        <img class="logo" src={Estourn} alt=Estournelles>
    </a>
    
    <h2 class="inbox">Lycée d'Estournelles de Constant</h2>
    <h4> 🗺️ Pau, France </h4>
    <h4> 📆 Septembre 2018 - Juillet 2021 </h4>    
    <h3>Baccalauréat options Mathématiques et Sciences de l'Ingénieur obtenu avec mention Très Bien</h3>
</article>

</section>

<h1> Mes Compétences :</h1>

<h2 class="subtitle"> Langages de programmation et frameworks de développement :</h2>

<section class="multigrid">

<article class="sbox">
    <h2>Java</h2>
</article>

<article class="sbox">
    <h2>HTML/JS/CSS</h2>
</article>

<article class="sbox">
    <h2>Python</h2>
</article>


<article class="sbox">
    <h2>C</h2>
</article>


<article class="sbox">
    <h2>C++</h2>
</article>


<article class="sbox">
    <h2>Svelte</h2>
</article>


<article class="sbox">
    <h2>ADA</h2>
</article>


<article class="sbox">
    <h2>OCaml</h2>
</article>

</section>

<h2 class="subtitle"> Certification de systèmes et méthodes formelles :</h2>

<section class = "multigrid">
    <article class="sbox">
    <h2>Eclipse Modeling Framework</h2>
</article>

<article class="sbox">
    <h2>Coq</h2>
</article>

<article class="sbox">
    <h2>Event-B Method (Rodin)</h2>
</article>

<article class="sbox">
    <h2>TLA+</h2>
</article>

<article class="sbox">
    <h2>Lean</h2>
</article>
</section>

<h2 class="subtitle"> Langues : </h2>

<section class="multigrid"> 

<article class="sbox">
    <h2>Anglais (C2)</h2>
</article>

<article class="sbox">
    <h2>Espagnol (A2+)</h2>
</article>

<article class="sbox">
    <h2>Japonais (N4)</h2>
</article>
    
</section>

<h1> Mes Passions : </h1>

<h2> Jeu de rôle sur table : </h2>

<h3 class=center>
    Je suis un joueur avide de jeu de rôle sur table depuis bientôt 8 ans. J'aime énormément le rôle de maître du jeu, et je 
    <a href="https://en.wikipedia.org/wiki/Gamemaster" target="_blank" rel="noopener noreferrer"> masterise </a> actuellement 
    plusieurs campagnes, et je suis joueur dans certaines autres. 

</h3>

<h2> Volleyball : </h2>



<h3 class=center>
    J'ai pratiqué beaucoup de sports différents pendant mon enfance et adolescence (Handball, Tennis, Badminton, Athlétisme), mais
    de tous ces sports, mon préféré est certainement le volleyball. J'en fais maintenant depuis 5 ans et je suis membre depuis l'année dernière de
    la section loisir du club TOAC TUC. J'apprécie aussi énormément regarder des matchs et je suis fan des Spacer's de Toulouse.
</h3>



<h2> Mangas : </h2>

<h3 class=center>
    Comme beaucoup d'autres gens de mon âge (surtout dans mon domaine d'étude) j'adore les mangas. J'en lis depuis que j'ai appris à lire 
    et mon amour pour ce médium artistique n'a pas baissé avec l'âge. Si vous souhaitez savoir quels sont mes mangas préférés, je vous invite à 
    aller voir la page <a href="/recommendations" >Recommandations</a>
</h3>

<h2> Cyclisme : </h2>

<h3 class=center>
    J'adore regarder des courses cyclistes, et je sais que beaucoup de gens se disent que c'est ennuyant, et ces gens n'ont pas totalement tort. Mais
    l'absence d'action rend les moments décisifs d'autant plus intéressants. Même si je ne recommanderais à personne de commencer à regarder le Milan-San Remo dès 10h du matin.
    Si vous voulez savoir quelles courses arrivent bientôt et si vos cyclistes favoris y participent, vous pouvez aller jeter un œil au
    <a href="/calendrier_cycliste">Calendrier</a>.
</h3>



<style>
    h1, h2 {
        text-align:center;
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