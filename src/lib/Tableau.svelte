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
</script>

<div class="media-container">

  <h1 class="media-title">À regarder !</h1>

  {#each medias as media (media.id)}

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

    </div>

  {/each}

</div>