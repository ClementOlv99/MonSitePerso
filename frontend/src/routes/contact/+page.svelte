<script>
    import { fade } from 'svelte/transition';
  let statusMessage = $state('');
  let name = $state('');

  function handleSubmit(event) {
    event.preventDefault();
    statusMessage = 'Vraiment........?';
  }

</script>

<svelte:head>
    <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'> 📩 </text></svg>" />
    <title> Contact </title>
</svelte:head>

<h1> Si vous voulez me contacter, envoyez moi un mail à : <span class="email"> louis-clement.olivier@irit.fr  </span></h1>

<div>





<h2> Formulaire de contact prioritaire (Urgence uniquement) </h2>

<form onsubmit={handleSubmit}>
  <div class="fields">
    <div class="field">
      <label for="nom">Nom :</label>
      <input type="text" id="nom" name="nom">
    </div>
    <div class="field">
      <label for="prenom">Prénom :</label>
      <input type="text" id="prenom" name="prenom">
    </div>
    <div class="field">
      <label for="sujet">Sujet de la requête :</label>
      <input type="text" id="sujet" name="sujet">
    </div>
    <div class="field">
      <label for="naissance">Date de Naissance :</label>
      <input type="text" id="naissance" name="naissance">
    </div>
    <div class="field">
      <label for="metier">Métier :</label>
      <input type="text" id="metier" name="metier">
    </div>
    <div class="field">
      <label for="salaire">Salaire Annuel Brut :</label>
      <input type="text" id="salaire" name="salaire">
    </div>
    <div class="field">
      <label for="secu">Code de Sécurité Sociale :</label>
      <input type="text" id="secu" name="secu">
    </div>
    <div class="field">
      <label for="couleur">Couleur préférée :</label>
      <input type="text" id="couleur" name="couleur">
    </div>
    <div class="field">
      <label for="cni">Code de la Carte d'Identité :</label>
      <input type="text" id="cni" name="cni">
    </div>
    <div class="field">
      <label for="astro">Signe astrologique chinois :</label>
      <input type="text" id="astro" name="astro">
    </div>
    <div class="field">
      <label for="cb">Code de Carte Banquaire :</label>
      <input type="text" id="cb" name="cb">
    </div>
    <div class="field">
      <label for="expiration">Date d'expiration de la Carte Banquaire :</label>
      <input type="text" id="expiration" name="expiration">
    </div>
    <div class="field">
      <label for="crypto">Cryptogramme Visuel de la Carte Banquaire :</label>
      <input type="text" id="crypto" name="crypto">
    </div>
  </div>

  <input type="submit" value="Soumettre">
</form> 

{#if statusMessage}
    <p transition:fade={{ duration: 1000 }}>{statusMessage}</p>
{/if}

</div>

<style>
    div {
        margin-top:50px;
        margin-right:150px;
        margin-left:150px;
    }

    h1 {
        margin-bottom: 80px;
        margin-top:80px;
        margin-left:100px
    }

    span.email {
        color:burlywood;
    }

    p {
        font-size:20px;
    }

    .fields {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 20px 40px;
        margin: 0 0 30px 0;
    }

    .fields .field {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin: 0;
    }

    .fields .field input {
        padding-top: 6px;
        padding-bottom: 6px;
    }


    @media (max-width: 800px) {
        .fields {
            grid-template-columns: 1fr;
        }
    }
</style>