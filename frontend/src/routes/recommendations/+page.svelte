
<script>

// Mangas
import Haikyuu from '#lib/assets/rmanga/Haikyuu.jpg';
import fma from '#lib/assets/rmanga/fma.jpg';
import liw from '#lib/assets/rmanga/liw.jpg';
import AE from '#lib/assets/rmanga/AE.png';
import ykn from '#lib/assets/rmanga/ykn.jpg';
import baki from '#lib/assets/rmanga/baki.png';

// Animes
import anohana from '#lib/assets/ranime/anohana.jpg';
import sg from '#lib/assets/ranime/sg.jpg';
import sc from '#lib/assets/ranime/samurai.jpg';
import toradora from '#lib/assets/ranime/toradora.jpg';
import Konosuba from '#lib/assets/ranime/Konosuba.jpg';
import Nana from '#lib/assets/ranime/Nana.png';
import DrStone from '#lib/assets/ranime/DrStone.jpeg';

// Jeux Vidéo
import DE from '#lib/assets/rjv/DE.jpg';
import P2 from '#lib/assets/rjv/P2.png';
import FNV from '#lib/assets/rjv/FNV.jpg';
import AC4 from '#lib/assets/rjv/AC4.jpg';
import Umineko from '#lib/assets/rjv/Umineko.jpg';
import deadlock from '#lib/assets/rjv/deadlock.jpg';
import KSP from '#lib/assets/rjv/KSP.jpg';

</script>

<svelte:head>
    <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'> 👑 </text></svg>" />
    <title>Mes Recommandations </title>
</svelte:head>

<h1 class=bigtitle> Mes Recommandations : </h1>

<h1> Mangas </h1>

<section class=grid>

<a class="main" href="https://mangadex.org/title/8f8b7cb0-7109-46e8-b12c-0448a6453dfa/haikyuu" target="_blank" rel="noopener noreferrer">
<article class="box">


    <h1 class=crown aria-hidden="true"> 👑 </h1>
    <img class=poster src={Haikyuu} alt=Haikyuu>

    <h2> Haikyuu </h2>

    <h3> 
        Simplement le meilleur manga de tous les temps. Je pourrais en parler des heures mais par souci de concision, je vous implorerai simplement 
        de le lire. C'est une des meilleures représentations de compétition sportive que j'aie jamais vues, et c'est une histoire incroyablement prenante
        à propos du volleyball.
    </h3>

    <h4> 10/10 </h4>

</article>
</a>

<a href="https://mangadex.org/title/dd8a907a-3850-4f95-ba03-ba201a8399e3/fullmetal-alchemist" target="_blank" rel="noopener noreferrer">
<article class="box">


    <img class=poster src={fma} alt="Fullmetal Alchemist">

    <h2> Fullmetal Alchemist </h2>

    <h4> 9/10 </h4>

    
</article>
</a>

<a href="https://mangadex.org/title/37f5cce0-8070-4ada-96e5-fa24b1bd4ff9/kaguya-sama-wa-kokurasetai-tensai-tachi-no-ren-ai-zunouseno" target="_blank" rel="noopener noreferrer">
<article class="box">


    <img class=poster src={liw} alt="Kaguya-sama">

    <h2> Kaguya-sama : Love is War </h2>

    <h4> 9.5/10 </h4>

</article>
</a>

<a href="https://mangadex.org/title/c9926df8-a200-40ba-8c05-0f5b375180c9/sayonara-eri" target="_blank" rel="noopener noreferrer">
<article class="box">


    <img class=poster src={AE} alt="Adieu Eri">

    <h2> Adieu Eri </h2>

    <h4> 8.6/10 </h4>

</article>
</a>

<a href="https://mangadex.org/title/69060a67-1d4e-4110-9d29-838bfd99917f/yagate-kimi-ni-naru" target="_blank" rel="noopener noreferrer">
<article class="box">

    <img class=poster src={ykn} alt="Bloom Into You">

    <h2> Bloom Into You </h2>

    <h4> 9.3/10 </h4>


</article>
</a>

<a href="https://mangadex.org/title/ea3122bb-0c28-4669-8686-d6df1274512f/grappler-baki" target="_blank" rel="noopener noreferrer">
<article class="box">

    <img class=poster src={baki} alt=Baki>

    <h2> Baki </h2>

    <h4> 8.3/10 </h4>


</article>
</a>



</section>




<h1> Anime : </h1>

<section class="grid"> 


<a class="main" href="https://myanimelist.net/anime/9989/Ano_Hi_Mita_Hana_no_Namae_wo_Bokutachi_wa_Mada_Shiranai" target="_blank" rel="noopener noreferrer">
<article class="box">


    <h1 class=crown aria-hidden="true"> 👑 </h1>
    <img class=poster src={anohana} alt=anohana>

    <h2> Anohana </h2>

    <h3> 
        Une œuvre à propos du deuil et du pardon, qui honnêtement, a changé la perception que le moi de 13 ans avait de la vie.
        J'ai toujours un réflexe pavlovien sur l'ending et je pleure dès que je l'entends. Si je ne pouvais vous recommander qu'un seul animé 
        ça serait celui-là.
         
    </h3>

    <h4> 10/10 </h4>

</article>
</a>

<a href="https://myanimelist.net/anime/9253/Steins_Gate" target="_blank" rel="noopener noreferrer">
<article class="box">


    <img class=poster src={sg} alt=sg>

    <h2> Steins;Gate </h2>

    <h4> 9.2/10 </h4>

    
</article>
</a>

<a href="https://myanimelist.net/anime/205/Samurai_Champloo" target="_blank" rel="noopener noreferrer">
<article class="box">


    <img class=poster src={sc} alt=sc>

    <h2> Samurai Champloo </h2>

    <h4> 8.9/10 </h4>

</article>
</a>

<a href="https://myanimelist.net/anime/4224/Toradora" target="_blank" rel="noopener noreferrer">
<article class="box">


    <img class=poster src={toradora} alt=toradora>

    <h2> Toradora </h2>

    <h4> 8.5/10 </h4>

</article>
</a>

<a href="https://myanimelist.net/anime/30831/Kono_Subarashii_Sekai_ni_Shukufuku_wo" target="_blank" rel="noopener noreferrer">
<article class="box">

    <img class=poster src={Konosuba} alt=konosuba>

    <h2> Konosuba </h2>

    <h4> 9.3/10 </h4>


</article>
</a>

<a href="https://myanimelist.net/anime/877/NANA" target="_blank" rel="noopener noreferrer">
<article class="box">

    <img class=poster src={Nana} alt=Nana>

    <h2> Nana </h2>

    <h4> 9/10 </h4>


</article>
</a>

<a href="https://myanimelist.net/anime/38691/Dr_Stone" target="_blank" rel="noopener noreferrer">
<article class="box">

    <img class=poster src={DrStone} alt=drstone>

    <h2> Dr. Stone </h2>

    <h4> 8.3/10 </h4>


</article>
</a>



</section>



<h1> Jeux Vidéo : </h1>

<section class=grid>

<a class="main" href="https://store.steampowered.com/app/632470/Disco_Elysium__The_Final_Cut/" target="_blank" rel="noopener noreferrer">
<article class="box">


    <h1 class=crown aria-hidden="true"> 👑 </h1>
    <img class=poster src={DE} alt="Disco Elysium">

    <h2> Disco Elysium </h2>

    <h3> 
        Un jeu où vous jouez un détective amnésique qui essaye de résoudre une affaire de meurtre. Je ne peux pas en dire plus, mais vous devez jouer à
        Disco Elysium. C'est un jeu absolument exceptionnel qui ne pourra sûrement jamais être répliqué.
    </h3>

    <h4> 10/10 </h4>

</article>
</a>

<a href="https://store.steampowered.com/app/620/Portal_2/" target="_blank" rel="noopener noreferrer">
<article class="box">


    <img class=poster src={P2} alt="Portal 2">

    <h2> Portal 2 </h2>

    <h4> 9.5/10 </h4>

    
</article>
</a>

<a href="https://store.steampowered.com/app/22380/Fallout_New_Vegas/" target="_blank" rel="noopener noreferrer">
<article class="box">


    <img class=poster src={FNV} alt="Fallout : New Vegas">

    <h2> Fallout : New Vegas </h2>

    <h4> 9.3/10 </h4>

</article>
</a>

<a href="https://store.steampowered.com/app/242050/Assassins_Creed_IV_Black_Flag/" target="_blank" rel="noopener noreferrer">
<article class="box">


    <img class=poster src={AC4} alt="Assassin's Creed : Black Flag">

    <h2> Assassin's Creed : Black Flag </h2>

    <h4> 8.1/10 </h4>

</article>
</a>

<a href="https://store.steampowered.com/app/406550/Umineko_When_They_Cry__Question_Arcs/" target="_blank" rel="noopener noreferrer">
<article class="box">

    <img class=poster src={Umineko} alt="Umineko When They Cry">

    <h2> Umineko When They Cry </h2>

    <h4> 8.2/10 </h4>


</article>
</a>

<a href="https://store.steampowered.com/app/1422450/Deadlock/" target="_blank" rel="noopener noreferrer">
<article class="box">

    <img class=poster src={deadlock} alt="Deadlock">

    <h2> Deadlock </h2>

    <h4> 7.9/10 </h4>


</article>
</a>

<a href="https://store.steampowered.com/app/220200/Kerbal_Space_Program/" target="_blank" rel="noopener noreferrer">
<article class="box">

    <img class=poster src={KSP} alt="Kerbal Space Program">

    <h2> Kerbal Space Program </h2>

    <h4> 9.8/10 </h4>


</article>
</a>




</section>



<style>
    h1, h2 {
        text-align: center;
    }

    h1.bigtitle {
        font-size: clamp(2rem, 8vw, 50px);
        margin-bottom:40px;
    }

    h1.crown {
        margin: 0; 
        line-height: 1;  
        font-size:60px;
        margin-bottom:20px;
    }

    .grid {
        display:grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        grid-auto-rows: 300px;
        gap: 12px;
        margin-top: 40px;
        margin-left: 40px;
        margin-right: 40px;
        max-width: 1300px;
        margin: 40px auto 0;
        padding: 0 40px;
    }

    .box {
        border:2px  solid  var(--accent);
        padding:10px;
        border-radius:10px;
        background: var(--elements) ;
        position:relative;
        height: 100%;
        box-sizing: border-box;
        transition: transform 0.2s ease, border-color 0.5s ease;
        
    }


    .poster {
        display: block;
        margin: 0 auto;
        margin-top:10px;
        height:150px;
        width:auto;
        border-radius:10px;
        border-style: solid;
        border-width: 2px;
        border-color: var(--accent);
        transition: border-color 0.5s ease;
        max-width: 100%;
        object-fit: cover;
    }

    
    .box:hover {
        transform: translateY(-8px);
        border-color: var(--text) ; 
    }

    .box:hover .poster {
    border-color:  var(--text);
    }


    .grid a {
    display: block;
    color: var(--text);
    text-decoration: none;
}

/* La grande case : colonne 1, sur 2 lignes */
.grid a.main {
    grid-column: 1;
    grid-row: 1 / span 2;
}

/* Les tuiles : forcées dans les colonnes 2 à 4 (grille 3x3 à droite) */
.grid a:nth-child(3n+2) { grid-column: 2; }
.grid a:nth-child(3n+3) { grid-column: 3; }
.grid a:nth-child(3n+4) { grid-column: 4; }

.box h4 {
    position: absolute;
    bottom: 10px;
    left: 10px;
    right: 0;
    margin: 0;
}

.grid a:hover {
    color: var(--text);
}

/* ---------- Tablette : 2 colonnes, la case principale prend toute la largeur ---------- */
@media (max-width: 1250px) {
    .grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        grid-auto-rows: minmax(300px, auto);   /* une case peut grandir si son texte est long */
    }

    /* On annule le placement à la main de la version ordinateur */
    .grid a.main,
    .grid a:nth-child(n) {
        grid-column: auto;
        grid-row: auto;
    }

    .grid a.main {
        grid-column: 1 / -1;
    }

    /* La note suit le contenu au lieu d'être posée en bas par-dessus le texte */
    .box {
        display: flex;
        flex-direction: column;
    }

    .box h4 {
        position: static;
        margin-top: auto;
        padding-top: 0.75rem;
    }
}

/* ---------- Téléphone : une seule colonne ---------- */
@media (max-width: 700px) {
    .grid {
        grid-template-columns: 1fr;
        grid-auto-rows: auto;
        padding: 0 1rem;
    }

    h1.crown {
        font-size: 44px;
    }
}
</style>