(() => {
  const desk = document.querySelector('[data-robot-desk]');
  if (!desk) return;

  const stage = desk.querySelector('[data-mouse-stage]');
  const mouse = desk.querySelector('[data-desk-mouse]');
  const status = desk.querySelector('[data-robot-status]');
  const nap = desk.querySelector('[data-robot-nap]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const awake = 'Waiting for a crumb of cheese.';
  let effect;
  let effectTimer;

  stage.classList.add('mouse-stage--roaming');
  mouse.disabled = false;
  desk.querySelector('[data-robot-tools]').hidden = false;

  function clearEffect() {
    window.clearTimeout(effectTimer);
    effect?.remove();
  }

  function reward(message, symbol) {
    if (desk.dataset.mood === 'nap') {
      status.textContent = 'Shh… the rat is still napping.';
      return;
    }

    clearEffect();
    status.textContent = message;
    effect = document.createElement('span');
    effect.className = 'desk-mouse__reward';
    effect.setAttribute('aria-hidden', 'true');
    effect.textContent = symbol;
    mouse.append(effect);
    effectTimer = window.setTimeout(clearEffect, reducedMotion.matches ? 1600 : 950);
  }

  mouse.addEventListener('click', () => reward('Happy little whiskers.', '♥'));
  desk.querySelector('[data-robot-pet]').addEventListener('click', () => {
    reward('Nibble, nibble. Excellent cheese.', '🧀');
  });

  nap.addEventListener('click', () => {
    const sleeping = desk.dataset.mood !== 'nap';
    desk.dataset.mood = sleeping ? 'nap' : 'idle';
    stage.classList.toggle('is-sleeping', sleeping);
    nap.setAttribute('aria-pressed', String(sleeping));
    nap.textContent = sleeping ? 'Wake up' : 'Nap mode';
    status.textContent = sleeping ? 'Asleep. Probably dreaming about cheddar.' : awake;
    clearEffect();
  });
})();
