(() => {
  const desk = document.querySelector('[data-robot-desk]');
  if (!desk) return;

  const tools = desk.querySelector('[data-robot-tools]');
  const status = desk.querySelector('[data-robot-status]');
  const mouse = desk.querySelector('.desk-mouse');
  const pet = desk.querySelector('[data-robot-pet]');
  const nap = desk.querySelector('[data-robot-nap]');
  const awake = 'Waiting for a crumb of cheese.';
  const asleep = 'Asleep. Probably dreaming about cheddar.';
  const replies = [
    'Nibble, nibble. Excellent cheese.',
    'Saving that one for later.',
    'Still not a real mouse. Still very pleased.'
  ];
  let pets = 0;
  let sleeping = false;
  tools.hidden = false;

  mouse.addEventListener('animationend', () => mouse.classList.remove('is-hopping'));

  pet.addEventListener('click', () => {
    if (sleeping) {
      status.textContent = 'Cheese noted. Still napping.';
      return;
    }
    desk.dataset.mood = 'happy';
    status.textContent = replies[pets % replies.length];
    pets += 1;
    mouse.classList.add('is-hopping');
  });

  nap.addEventListener('click', () => {
    sleeping = !sleeping;
    nap.setAttribute('aria-pressed', String(sleeping));
    desk.dataset.mood = sleeping ? 'nap' : 'idle';
    mouse.classList.remove('is-hopping');
    status.textContent = sleeping ? asleep : awake;
  });
})();
