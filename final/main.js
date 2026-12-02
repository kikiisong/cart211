const A = [
  { type: 'title', leftImage: 'assets/title-a-left.png', leftAlt: 'text', rightImage: 'assets/title-a-right.png', rightAlt: 'drawing' },
  {
    type: 'duo', text: 'Girl 1 and girl 2 met. Girl 2 was new to the city.',
    leftImage: 'assets/p1-a-left.png', leftAlt: 'girl 1',
    rightImage: 'assets/p1-a-right.png', rightAlt: 'girl 2'
  },
  {
    type: 'bubbles',
    text: 'Girl 1 introduced girl 2 to everything she liked.',
    bubbles: [
      { prompt: 'click to reveal the memory', memory: 'Her favorite cafe is Rabbit House' },
      { prompt: '', memory: 'Her favorite movie is Scream' },
      { prompt: '', memory: 'Her favorite artist is Toe' }
    ]
  },
  {
    type: 'duo', fadeLeft: true,
    text: 'Girl 1 says she needs to focus on school, so they stop hanging out so often.',
    leftImage: 'assets/p1-a-left.png', leftAlt: 'girl 1',
    rightImage: 'assets/p1-a-right.png', rightAlt: 'girl 2'
  },
  {
    type: 'chat',
    text: 'Girl 2 love bombs girl 1 with info and hangout plans that are catered to her taste.',
    messages: [
      { image: 'assets/p4-a-bubble1.png', alt: 'cafe' },
      { image: 'assets/p4-a-bubble2.png', alt: 'movie' },
      { image: 'assets/p4-a-bubble3.png', alt: 'concert' }
    ]
  },
  {
    type: 'chat',
    text: 'Girl 1 is surprised how well girl 2 knows her.',
    messages: [
      { image: 'assets/p4-a-bubble1.png', alt: 'cafe' },
      { image: 'assets/p4-a-bubble2.png', alt: 'movie' },
      { image: 'assets/p4-a-bubble3.png', alt: 'concert' }
    ],
    replies: [
      { image: 'assets/p5-a-bubble1.png', alt: 'cafe reply' },
      { image: 'assets/p5-a-bubble2.png', alt: 'movie reply' },
      { image: 'assets/p5-a-bubble3.png', alt: 'concert reply' }
    ]
  },
  {
    type: 'bubbles', floaters: 20,
    text: 'They spend so much time together.<br>Girl 2 feels so happy.',
    bubbles: [
      { prompt: 'click to reveal the memory', memory: 'Went to the new cafe' },
      { prompt: '', memory: 'Went to the movie' },
      { prompt: '', memory: 'Food & concert' }
    ]
  },
  {
    type: 'duo', fadeLeft: true,
    text: 'One day, girl 1, again, says she needs to focus on other things, and cuts contact',
    leftImage: 'assets/p1-a-left.png', leftAlt: 'girl 1',
    rightImage: 'assets/p1-a-right.png', rightAlt: 'girl 2'
  },
  { type: 'solo', text: 'This time, girl 2 knows how to get her back...', image: 'assets/p1-a-right.png', alt: 'Girl 2' },
  { type: 'end', text: 'To be continued' }
];

const changesB = {
  0: { leftImage: 'assets/title-b-left.png',rightImage: 'assets/title-b-right.png' },
   1: { text: 'Girl 1 got a laptop.' , rightImage: 'assets/p1-b-right.png'},
   2: { text: 'Wow... She can literally find anything on the internet...',
    bubbles: [
      { prompt: 'click to reveal the search keywords', memory: 'Rabbit House address' },
      { prompt: '', memory: 'Scream streaming' },
      { prompt: '', memory: 'Toe new album' }
    ]
   },
   3:{ text: 'She spent a bit too much time online, so she decides to take a break.', rightImage: 'assets/p1-b-right.png'},
   4: { text: 'She starts to get A LOT of notifications.',
    messages: [
      { image: 'assets/p4-b-bubble1.png', alt: 'cafe' },
      { image: 'assets/p4-b-bubble2.png', alt: 'movie' },
      { image: 'assets/p4-b-bubble3.png', alt: 'concert' }
    ]
   },
   5: { text: 'It almost feel like someone\'s reading her mind',
    messages: [
      { image: 'assets/p4-b-bubble1.png', alt: 'cafe' },
      { image: 'assets/p4-b-bubble2.png', alt: 'movie' },
      { image: 'assets/p4-b-bubble3.png', alt: 'concert' }
    ],
    replies: [
      { image: 'assets/p5-a-bubble1.png', alt: 'cafe reply' },
      { image: 'assets/p5-a-bubble2.png', alt: 'movie reply' },
      { image: 'assets/p5-b-bubble3.png', alt: 'concert reply' }
    ]
   },
   6: { text: 'She\'s drowning in endless short videos, suggestions, ads...',
    bubbles: [
      { prompt: 'click to reveal the notification', memory: 'New Cafe' },
      { prompt: '', memory: 'New Movie' },
      { prompt: '', memory: 'Food' }
    ]
   },
   7: { text: 'She needs to quit, and experience life in her original way again. ', rightImage: 'assets/p1-b-right.png' },
   8: { text: 'Will the algorithm let her?', image: 'assets/p1-b-right.png'},
   9: { text: 'To be continued?'}
};

const story = {
  A,
  B: A.map((page, i) => ({ ...page, ...changesB[i] }))
};

const QUIET_MS = 200;     // wheel pause
const DURATION = 0.8;     // page transition time
const FLOAT_START = 1000; // floating bubble start
const FLOAT_EVERY = 500; // floating bubble interval

const img = (src, alt, cls = '') => `<img${cls ? ` class="${cls}"` : ''} src="${src}" alt="${alt}">`;

const chatStack = (list, cls, allShown) =>
  `<button type="button" class="chat-stack ${cls}">${list.map((m, i) =>
    `<img class="chat-msg${allShown || i === 0 ? ' shown' : ''}" style="--i:${i}" src="${m.image}" alt="${m.alt}">`
  ).join('')}</button>`;

const templates = {
  title: s => `<section class="scene title-scene">
    <div class="title-left"><img class="item" src="${s.leftImage}" alt="${s.leftAlt}"></div>
    <img class="title-right" src="${s.rightImage}" alt="${s.rightAlt}">
  </section>`,

  duo: s => `<section class="scene duo-scene">
    <div class="duo-text"><p class="item">${s.text}</p></div>
    <div class="duo-images">
      ${img(s.leftImage, s.leftAlt, s.fadeLeft ? 'fade-away' : '')}
      ${img(s.rightImage, s.rightAlt)}
    </div>
  </section>`,

  solo: s => `<section class="scene duo-scene solo">
    ${s.text ? `<div class="duo-text"><p class="item">${s.text}</p></div>` : ''}
    <div class="duo-images">${img(s.image, s.alt)}</div>
  </section>`,

  bubbles: s => `<section class="scene bubble-scene" data-floaters="${s.floaters || 0}">
    <div class="bubble-text"><p class="item">${s.text}</p></div>
    <div class="bubbles item">
      ${s.bubbles.map((b, i) => `<button type="button" class="bubble" data-memory="${b.memory}" aria-live="polite" aria-label="${b.prompt || 'Reveal memory ' + (i + 1)}">${b.prompt}</button>`).join('')}
    </div>
  </section>`,

  chat: s => `<section class="scene chat-scene">
    <div class="chat-text"><p class="item">${s.text}</p></div>
    ${chatStack(s.messages, '', !!s.replies)}
    ${s.replies ? chatStack(s.replies, 'left', false) : ''}
  </section>`,

  end: s => `<section class="scene end-scene">
    <p class="item">${s.text}</p>
    <button class="switch item" role="switch" aria-checked="${version === 'B'}" aria-label="${version === 'A' ? 'Show version B' : 'Show version A'}">
      <span class="track"><span class="knob"></span></span>
    </button>
  </section>`
};

const stage = document.getElementById('stage');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let version = 'A', index = 0, busy = false, scenes = [];

function render() {
  document.body.dataset.version = version;
  stage.innerHTML = story[version].map(s => templates[s.type](s)).join('');
  scenes = [...stage.children];
  gsap.set(scenes, { autoAlpha: 0 });
  gsap.set(scenes[index], { autoAlpha: 1 });
}

function animateIn(scene) {
  return gsap.fromTo(scene.querySelectorAll('.item'),
    { y: reduced ? 0 : 24, opacity: 0 },
    { y: 0, opacity: 1, duration: reduced ? .2 : .5, stagger: reduced ? 0 : .12, delay: reduced ? 0 : .35 });
}

let floatTimer = null;

function stopFloaters() {
  clearTimeout(floatTimer);
}

function startFloaters(scene) {
  const max = Number(scene.dataset.floaters);
  if (!max) return;
  scene.querySelectorAll('.floater').forEach(f => f.remove());   // fresh start each visit
  let count = 0;
  const addOne = () => {
    if (count >= max) return;
    const box = scene.getBoundingClientRect();
    const text = scene.querySelector('.bubble-text p').getBoundingClientRect();
    const size = 40 + Math.random() * 80;
    const pad = 16;
    let x, y, tries = 0, clear;
    do {
      x = Math.random() * (box.width - size);
      y = Math.random() * (box.height - size);
      const l = box.left + x, t = box.top + y;
      clear = l + size < text.left - pad || l > text.right + pad ||
              t + size < text.top - pad  || t > text.bottom + pad;
    } while (!clear && ++tries < 50);
    if (clear) {
      const f = document.createElement('div');
      f.className = 'floater';
      f.style.cssText = `left:${x}px; top:${y}px; width:${size}px; height:${size}px`;
      scene.appendChild(f);
      count++;
    }
    floatTimer = setTimeout(addOne, FLOAT_EVERY);
  };
  floatTimer = setTimeout(addOne, FLOAT_START);
}

function goTo(target) {
  if (busy || target === index || target < 0 || target >= scenes.length) return;
  busy = true;
  const dir = target > index ? 1 : -1;
  const from = scenes[index], to = scenes[target];
  index = target;
  stopFloaters();

  const fading = to.querySelector('.fade-away');
  if (fading) {
    gsap.killTweensOf(fading);
    gsap.set(fading, { opacity: 1 });
  }

  const tl = gsap.timeline({
    //when snapped
    onComplete: () => {
      gsap.set(from, { autoAlpha: 0 });
      busy = false;
      startFloaters(to);
      if (fading) gsap.to(fading, { opacity: 0, delay: 0.1, duration: 2, ease: 'power1.inOut' });
    }
  });
  gsap.set(to, { autoAlpha: reduced ? 0 : 1, yPercent: reduced ? 0 : 100 * dir, zIndex: 2 });
  gsap.set(from, { zIndex: 1 });
  if (reduced) tl.to(to, { autoAlpha: 1, duration: .2 }, 0);
  else {
    tl.to(to, { yPercent: 0, duration: DURATION, ease: 'power3.inOut' }, 0)
      .to(from, { yPercent: -30 * dir, duration: DURATION, ease: 'power3.inOut' }, 0);
  }
  tl.add(animateIn(to), 0);
}

function switchVersion(toggle) {
  if (busy) return;
  busy = true;
  stopFloaters();
  toggle.setAttribute('aria-checked', String(version === 'A'));
  gsap.timeline()
    .to('#wipe', { autoAlpha: 1, duration: .45, delay: .35 })
    //swap content while the screen is covered
    .call(() => {
      version = version === 'A' ? 'B' : 'A';
      index = 0;
      render();
    })
    .to('#wipe', { autoAlpha: 0, duration: .6, delay: .15, onComplete: () => { busy = false; } })
    .call(() => animateIn(scenes[0]), null, '<');
}


const next = () => goTo(index + 1);
const prev = () => goTo(index - 1);


let lastWheel = -Infinity, wheelArmed = false, touchArmed = false;
window.addEventListener('wheel', () => {
  const now = performance.now();
  if (now - lastWheel > QUIET_MS) wheelArmed = true;  // fresh scroll after a pause
  lastWheel = now;
}, { capture: true, passive: true });

function gesture(self, move) {
  const isWheel = self.event.type === 'wheel';
  if (isWheel ? !wheelArmed : !touchArmed) return;
  if (isWheel) wheelArmed = false; else touchArmed = false;  // used up even if locked
  move();
}

gsap.registerPlugin(Observer);
Observer.create({
  target: window,
  type: 'wheel,touch',
  wheelSpeed: -1, // makes wheel and swipe directions match
  tolerance: 30,
  preventDefault: true,
  lockAxis: true,
  onPress: () => { touchArmed = true; },
  onUp: self => gesture(self, next), // scroll down / swipe up
  onDown: self => gesture(self, prev)
});

// Keyboard control
window.addEventListener('keydown', e => {
  if (e.repeat) return;
  if (e.key === ' ' && e.target.closest('button')) return;  // let Space press the button
  if (['ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); next(); }
  if (['ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); prev(); }
});

// Clicks inside the pages
stage.addEventListener('click', e => {
  const bubble = e.target.closest('.bubble');
  // reveal memory
  if (bubble) {
    bubble.textContent = bubble.dataset.memory;
    bubble.setAttribute('aria-label', bubble.dataset.memory);
    return;
  }

  const toggle = e.target.closest('.switch');
  // change version
  if (toggle) { switchVersion(toggle); return; }

  // show message
  const chat = e.target.closest('.chat-scene');
  const hidden = chat && chat.querySelector('.chat-msg:not(.shown)');
  if (hidden) hidden.classList.add('shown');
});

render();