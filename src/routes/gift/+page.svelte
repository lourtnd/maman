<script>
  import { onMount, tick } from 'svelte';
  import './style.css';

  const messages = [
    { sender: 'S', text: "J'ai regardé un super film l'autre jour que je voulais te conseiller", delay: 2200 },
    { sender: 'D', text: "C'est quoi ?", delay: 1400 },
    { sender: 'S', text: "Argh.. J'ai oublié de le noter ! Je m'en souviens plus !", delay: 2400 },
    { sender: 'D', text: "Hmmm... dommage, je ne vais pas pouvoir le noter dans ma super liste des films à absolument voir une fois dans sa vie, avec tous les autres que tu m'as déjà conseillés ... Zut !", delay: 4200 },
    { sender: 'S', text: 'Il faudrait que je puisse noter les films que je vois', delay: 2200 },
    { sender: 'S', text: 'et que toi tu puisses garder toutes mes recommandations !', delay: 2100 },
    { sender: 'D', text: '...', delay: 1400 },
    { sender: 'D', text: "m'en dis pas plus", delay: 1700 }
  ];

  let visibleCount = $state(0);
  let typing = $state('');
  let showGift = $state(false);
  /** @type {HTMLDivElement} */
  let conversation;

  onMount(() => {
    let cancelled = false;
    /** @type {ReturnType<typeof setTimeout>} */
    let timer;
    /** @type {() => void} */
    let release = () => {};

    /** @param {number} ms */
    function wait(ms) {
      return new Promise((resolve) => {
        release = () => resolve(undefined);
        timer = setTimeout(release, ms);
      });
    }

    async function scrollDown() {
      await tick();
      if (!cancelled && conversation) {
        conversation.scrollTo({ top: conversation.scrollHeight, behavior: 'smooth' });
      }
    }

    async function play() {
      await wait(800);
      for (const message of messages) {
        if (cancelled) return;
        typing = message.sender;
        await scrollDown();
        if (cancelled) return;
        await wait(message.delay);
        if (cancelled) return;
        typing = '';
        visibleCount += 1;
        await scrollDown();
        if (cancelled) return;
        await wait(650);
      }
      if (cancelled) return;
      await wait(1000);
      if (cancelled) return;
      showGift = true;
      await scrollDown();
    }

    play();
    return () => {
      cancelled = true;
      clearTimeout(timer);
      release();
    };
  });
</script>

<svelte:head>
  <title>Une petite surprise ❤️</title>
</svelte:head>

<div class="gift-page">
  <section class="gift-phone" aria-label="Conversation surprise">
    <header class="gift-header">
      <div class="gift-avatar">L</div>
      <h1>Lou (ma fille préférée ❤️)</h1>
      <span>Messages</span>
    </header>

    <div class="gift-conversation" bind:this={conversation} role="log" aria-live="polite">
      <div class="gift-timestamp">Aujourd’hui</div>
      {#each messages.slice(0, visibleCount) as message, i (i)}
        <div class="gift-message-row" class:sent={message.sender === 'S'}>
          <div class="gift-bubble">{message.text}</div>
        </div>
      {/each}

      {#if typing}
        <div class="gift-message-row" class:sent={typing === 'S'}>
          <div class="gift-bubble gift-typing" aria-label="Message en cours de rédaction">
            <span></span><span></span><span></span>
          </div>
        </div>
      {/if}

      {#if showGift}
        <div class="gift-reveal">
          <a href="/" class="gift-link" aria-label="Ouvrir mon cadeau">
            <span class="gift-emoji" aria-hidden="true">🎁</span>
            <span>Ouvre ton cadeau !</span>
          </a>
        </div>
      {/if}
    </div>
  </section>
</div>
