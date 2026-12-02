const story = {
  A: [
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
        { prompt: '', memory: 'Her favorite artist is toe' }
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
    { type:'chat',
  text:'Girl 1 is surprised how well girl 2 knows her.',
  messages:[
    { image:'assets/p4-a-bubble1.png', alt:'cafe' },
    { image:'assets/p4-a-bubble2.png', alt:'movie' },
    { image:'assets/p4-a-bubble3.png', alt:'concert' }
  ],
  replies:[
    { image:'assets/p5-a-bubble1.png', alt:'cafe reply' },
    { image:'assets/p5-a-bubble2.png', alt:'movie reply' },
    { image:'assets/p5-a-bubble3.png', alt:'concert reply' }
  ] },
  { type:'bubbles', floaters:20,
  text:'They spend so much time together.<br>Girl 2 feels so happy.',
  bubbles:[
    { prompt:'click to reveal the memory', memory:'Went to the new cafe' },
    { prompt:'', memory:'Went to the movie' },
    { prompt:'', memory:'Food & concert' }
  ] },
  {
      type: 'duo', fadeLeft: true,
      text: 'One day, girl 1, again, says she needs to focus on other things, and cuts contact',
      leftImage: 'assets/p1-a-left.png', leftAlt: 'girl 1',
      rightImage: 'assets/p1-a-right.png', rightAlt: 'girl 2'
    },
    { type:'solo', text:'This time, girl 2 knows how to get her back...', image:'assets/p1-a-right.png', alt:'Girl 2' },
    { type:'end', text:'To be continued' }
  ],
  B: [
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
        { prompt: '', memory: 'Her favorite artist is toe' }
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
    { type:'chat',
  text:'Girl 1 is surprised how well girl 2 knows her.',
  messages:[
    { image:'assets/p4-a-bubble1.png', alt:'cafe' },
    { image:'assets/p4-a-bubble2.png', alt:'movie' },
    { image:'assets/p4-a-bubble3.png', alt:'concert' }
  ],
  replies:[
    { image:'assets/p5-a-bubble1.png', alt:'cafe reply' },
    { image:'assets/p5-a-bubble2.png', alt:'movie reply' },
    { image:'assets/p5-a-bubble3.png', alt:'concert reply' }
  ] },
  { type:'bubbles', floaters:20,
  text:'They spend so much time together.<br>Girl 2 feels so happy.',
  bubbles:[
    { prompt:'click to reveal the memory', memory:'Went to the new cafe' },
    { prompt:'', memory:'Went to the movie' },
    { prompt:'', memory:'Food & concert' }
  ] },
  {
      type: 'duo', fadeLeft: true,
      text: 'One day, girl 1, again, says she needs to focus on other things, and cuts contact',
      leftImage: 'assets/p1-a-left.png', leftAlt: 'girl 1',
      rightImage: 'assets/p1-a-right.png', rightAlt: 'girl 2'
    },
    { type:'solo', text:'This time, girl 2 knows how to get her back...', image:'assets/p1-a-right.png', alt:'Girl 2' },
    { type:'end', text:'To be continued' }
  ]
};

const QUIET_MS = 200;   // wheel must pause this long before a new scroll counts
const DURATION = 0.8;   // seconds per scene transition

const $ = id => document.getElementById(id);
const stage = $('stage');
let version = 'A', index = 0, busy = false, scenes = [];
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function render() {
  document.body.dataset.version = version;
  stage.innerHTML = story[version].map(s => {
    if (s.type === 'title') {
      return `<section class="scene title-scene">
        <div class="title-left">
          <img class="item" src="${s.leftImage}" alt="${s.leftAlt}">
        </div>
        <img class="title-right" src="${s.rightImage}" alt="${s.rightAlt}">
      </section>`;
    }
    else if (s.type === 'duo') {
      return `<section class="scene duo-scene">
        <div class="duo-text"><p class="item">${s.text}</p></div>
        <div class="duo-images">
           <img class="${s.fadeLeft ? 'fade-away' : ''}" src="${s.leftImage}" alt="${s.leftAlt}">
          <img src="${s.rightImage}" alt="${s.rightAlt}">
        </div>
      </section>`;
    }
    else if (s.type === 'bubbles') {
       return `<section class="scene bubble-scene" data-floaters="${s.floaters || 0}">
        <div class="bubble-text"><p class="item">${s.text}</p></div>
        <div class="bubbles item">
          ${s.bubbles.map((b, i) => `<button type="button" class="bubble" data-memory="${b.memory}" aria-live="polite" aria-label="${b.prompt || 'Reveal memory ' + (i + 1)}">${b.prompt}</button>`).join('')}
        </div>
      </section>`;
    }
   else if (s.type === 'chat') {
      return `<section class="scene chat-scene">
        <div class="chat-text"><p class="item">${s.text}</p></div>
        <button type="button" class="chat-stack">
          ${s.messages.map((m, i) => `<img class="chat-msg ${i === 0 || s.replies ? 'shown' : ''}" style="--i:${i}" src="${m.image}" alt="${m.alt}">`).join('')}
        </button>
        ${s.replies ? `<button type="button" class="chat-stack left">
          ${s.replies.map((m, i) => `<img class="chat-msg ${i === 0 ? 'shown' : ''}" style="--i:${i}" src="${m.image}" alt="${m.alt}">`).join('')}
        </button>` : ''}
      </section>`;
    }
    else if (s.type === 'solo') {
      return `<section class="scene duo-scene solo">
        ${s.text ? `<div class="duo-text"><p class="item">${s.text}</p></div>` : ''}
        <div class="duo-images">
          <img src="${s.image}" alt="${s.alt}">
        </div>
      </section>`;
    }
    else if (s.type === 'end') {
      return `<section class="scene end-scene">
        <p class="item">${s.text}</p>
        <button class="switch item" role="switch" aria-checked="${version === 'B'}" aria-label="${version === 'A' ? 'Show version B' : 'Show version A'}">
          <span class="track"><span class="knob"></span></span></button>
      </section>`;
    }
    return null;
  }).join('');
  scenes = [...stage.children];
  gsap.set(scenes, { autoAlpha: 0 });
  gsap.set(scenes[index], { autoAlpha: 1 });
  const toggle = stage.querySelector('.switch');
  toggle.addEventListener('click', () => switchVersion(toggle));
}

function updateUI() {
  document.body.classList.toggle('on-title', index === 0);
  $('where').textContent = `Version ${version} · Page ${index + 1}/${story[version].length}`;
  $('state').textContent = busy ? 'locked' : 'ready';
  $('prev').disabled = index === 0;
  $('next').disabled = index === story[version].length - 1;
}

function animateIn(scene) {
  return gsap.fromTo(scene.querySelectorAll('.item'),
    { y: reduced ? 0 : 24, opacity: 0 },
    { y: 0, opacity: 1, duration: reduced ? .2 : .5, stagger: reduced ? 0 : .12, delay: reduced ? 0 : .35 });
}

// Drifting background bubbles: appear one by one at random spots, never over the text
const FLOAT_START = 2000;   // ms to wait after the page snaps
const FLOAT_EVERY = 1500;   // ms between new bubbles
let floatTimer = null;

function stopFloaters() {
  clearTimeout(floatTimer);
  floatTimer = null;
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
  busy = false; updateUI();
    startFloaters(to);
  if (fading) {                       // show it again on every visit
    gsap.killTweensOf(fading);
    gsap.set(fading, { opacity: 1 });
  }
  updateUI();
  const tl = gsap.timeline({
    onComplete: () => {
      gsap.set(from, { autoAlpha: 0 });
      busy = false; updateUI();
      if (fading) gsap.to(fading, { opacity: 0, delay: 0.5, duration: 3, ease: 'power1.inOut' });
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
  busy = true; updateUI();
  stopFloaters();
  toggle.setAttribute('aria-checked', String(version === 'A'));
  gsap.timeline()
    .to('#wipe', { autoAlpha: 1, duration: .45, delay: .35 })
    .call(() => {            // swap content while the screen is covered
      version = version === 'A' ? 'B' : 'A';
      index = 0;
      render(); updateUI();
    })
    .to('#wipe', {
      autoAlpha: 0, duration: .6, delay: .15,
      onComplete: () => { busy = false; updateUI(); }
    })
    .call(() => animateIn(scenes[0]), null, '<');
}

const next = () => goTo(index + 1);
const prev = () => goTo(index - 1);

// One gesture = one page. A gesture is "armed" when it starts and used up by its first move.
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
render(); updateUI();

Observer.create({
  target: window,
  type: 'wheel,touch',
  wheelSpeed: -1,        // makes wheel and swipe directions match
  tolerance: 30,
  preventDefault: true,
  lockAxis: true,
  onPress: () => { touchArmed = true; },
  onUp: self => gesture(self, next),   // swipe up / scroll down
  onDown: self => gesture(self, prev)
});

$('next').addEventListener('click', next);
$('prev').addEventListener('click', prev);

window.addEventListener('keydown', e => {
  if (e.repeat) return;
  if (e.key === ' ' && e.target.closest('button')) return;  // let Space press the button
  if (['ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); next(); }
  if (['ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); prev(); }
});

stage.addEventListener('click', e => {
  const bubble = e.target.closest('.bubble');
  if (!bubble) return;
  bubble.textContent = bubble.dataset.memory;
  bubble.setAttribute('aria-label', bubble.dataset.memory);
});

// Click anywhere on the chat page to show the next message
stage.addEventListener('click', e => {
  const chat = e.target.closest('.chat-scene');
  if (!chat) return;
  const hidden = chat.querySelector('.chat-msg:not(.shown)');
  if (hidden) hidden.classList.add('shown');
});