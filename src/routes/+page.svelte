<script>
  import Form from '../lib/Form.svelte';
  import Tableau from '../lib/Tableau.svelte';

  import { openTab } from '../lib/page.js';
  import './style.css';

  let activeTab = $state('Form');
  let { data } = $props();
</script>

<main class:page-red={activeTab === 'Tableau'}>
  <div class="d-flex">
    <button
      class="tab-button flex-fill"
      class:tab-beige={activeTab === 'Form'}
      class:tab-red={activeTab !== 'Form'}
      onclick={() => activeTab = openTab('Form')}
    >
      J'ai vu un super film l'autre jour ...
    </button>

    <button
      class="tab-button flex-fill"
      class:tab-red={activeTab === 'Tableau'}
      class:tab-beige={activeTab !== 'Tableau'}
      onclick={() => activeTab = openTab('Tableau')}
    >
      Je pioche (enfin) dans la liste
    </button>
  </div>

  {#if activeTab === 'Form'}
    <Form />
  {:else if activeTab === 'Tableau'}
    <Tableau medias={data.media} />
  {/if}
</main>