<script>
  let { medias = [] } = $props();
  import { mediaTypes } from '../lib/mediaTypes.js';

  import { invalidateAll } from '$app/navigation';

  /**
   * @param {number} id
   * @param {boolean} checked
   */
  async function updateSeen(id, checked) {
    const formData = new FormData();

    formData.append('id', String(id));
    formData.append('seen', checked ? '1' : '0');

    try {
      const response = await fetch('?/updateSeen', {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        throw new Error('Erreur lors de la mise à jour');
      }

      await invalidateAll();
    } catch (error) {
      console.error(error);
      alert('Impossible de modifier le statut du média');
      await invalidateAll();
    }
  }

  /**
   * @param {number} id
   */
  async function deleteMedia(id) {
      if (!confirm('Voulez-vous vraiment supprimer ce média ?')) {
          return;
      }

      const formData = new FormData();
      formData.append('id', String(id));

      try {
          const response = await fetch('?/deleteMedia', {
              method: 'POST',
              body: formData
          });

          if (!response.ok) {
              throw new Error('Erreur lors de la suppression');
          }

          await invalidateAll();

      } catch (error) {
          console.error(error);
          alert('Impossible de supprimer le média');
      }
  }

  function resetFilters() {
      filterType = 'all';
      filterSeen = 'all';
      sortDate = 'desc';
  }

  let filterType = $state('all');
  let filterSeen = $state('all');
  let sortDate = $state('desc');

  let filteredMedia = $derived(
    (medias ?? [])
        .filter(media =>
            filterType === 'all' ||
            Number(media.type) === Number(filterType)
        )
        .filter(media =>
            filterSeen === 'all' ||
            Number(media.seen) === Number(filterSeen)
        )
        .sort((a, b) =>
            sortDate === 'desc'
                ? new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
                : new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
        )
);
</script>

<div class="media-container">

  <h1 class="media-title">À regarder !</h1>

  <div class="filters">

    <div class="filter-item">
        <label for="filter-type">Type</label>
        <select id="filter-type" class="form-select"
                bind:value={filterType}>
            <option value="all">Tous les types</option>
            <option value="1">Film</option>
            <option value="2">Série</option>
            <option value="3">Documentaire</option>
            <option value="4">Autre</option>
        </select>
    </div>

    <div class="filter-item">
        <label for="filter-seen">Statut</label>
        <select id="filter-seen" class="form-select"
                bind:value={filterSeen}>
            <option value="all">Tous</option>
            <option value="1">Vu</option>
            <option value="0">Non vu</option>
        </select>
    </div>

    <div class="filter-item">
        <label for="sort-date">Date d'ajout</label>
        <select id="sort-date" class="form-select"
                bind:value={sortDate}>
            <option value="desc">Plus récents</option>
            <option value="asc">Plus anciens</option>
        </select>
    </div>
    <div class="filter-actions">
      <button
          class="reset-button"
          onclick={resetFilters}
          title="Réinitialiser les filtres"
          aria-label="Réinitialiser les filtres"
      >
          <i class="bi bi-arrow-counterclockwise"></i>
      </button>
    </div>
</div>


  {#each filteredMedia as media (media.id)}

    <div class="media-card">

      <!-- Nom et type -->
      <div class="media-header">
        <h2>{media.name}</h2>

        <span class="media-type">
          {mediaTypes[media.type] ?? 'Inconnu'}
        </span>
      </div>

      <!-- Importance et statut -->
      <div class="media-details">

        <div class="stars">
          {#each [1, 2, 3, 4, 5] as star}
            <span
              class="star-symbol"
              style:--fill={`${Math.max(0, Math.min(1, media.importance - (star - 1))) * 100}%`}
            >★</span>
          {/each}
        </div>

        <label class="media-seen">
          <input
            type="checkbox"
            checked={media.seen === 1}
            onchange={(event) =>
              updateSeen(media.id, event.currentTarget.checked)}
          />
          VU
        </label>

      </div>

      <!-- Commentaire -->
      {#if media.commentaire?.trim()}
        <div class="media-comment">
          {media.commentaire}
        </div>
      {/if}
      <div class="media-footer">
          <p class="date-ajout">
              Ajouté le {new Date(media.created_at).toLocaleDateString('fr-FR', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
              })}
          </p>

          <button
              class="delete-button"
              onclick={() => deleteMedia(media.id)}
              aria-label="Supprimer le média"
              title="Supprimer"
          >
              <i class="bi bi-trash"></i>
          </button>
      </div>

    </div>

  {:else}
      <p>Aucun résultat.</p>
  {/each}

</div>