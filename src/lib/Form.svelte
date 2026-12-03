<script>
  import { mediaTypes } from '../lib/mediaTypes.js';
  let importance = $state(0);
</script>

<div class="form-card">
  <form method="post" action="?/addMedia">
    <fieldset>
      <p>
        <label for="media_name">NOM :</label>
        <input type="text" id="media_name" name="name" />
      </p>

      <p>
        <label for="media_type">Type :</label>

        <select id="media_type" name="type" required>
          <option value="" disabled selected>Choisir un type</option>

          {#each Object.entries(mediaTypes) as [value, label]}
            <option value={value}>{label}</option>
          {/each}
        </select>
      </p>

      <div class="mb-3">
        <p class="importance-label">Importance :</p>

        <div class="stars" aria-label="Importance sur 5">
          {#each [1, 2, 3, 4, 5] as star}
            <div class="star">
              <button
                type="button"
                class="half left"
                aria-label={`${star - 0.5} étoiles`}
                onclick={() => importance = star - 0.5}
              ></button>

              <button
                type="button"
                class="half right"
                aria-label={`${star} étoiles`}
                onclick={() => importance = star}
              ></button>

              <span
                class="star-symbol"
                style:--fill={`${Math.max(0, Math.min(1, importance - (star - 1))) * 100}%`}
              >★</span>
            </div>
          {/each}
        </div>

        <input
          type="hidden"
          id="media_importance"
          name="importance"
          value={importance}
        />

        <p>{importance} / 5</p>
      </div>

      <p>
        <label for="media_commentaire">Commentaire :</label>
        <textarea
          id="media_commentaire"
          name="commentaire"
        ></textarea>
      </p>
    </fieldset>

    <button type="submit" class="submit-button"> Ajouter</button>
  </form>
</div>