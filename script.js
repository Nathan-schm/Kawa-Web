/* ============================================================
   KAWASAKI — interactions
   ============================================================ */

document.documentElement.classList.add("js");

/* ---- Catalogue (specs indicatifs) ---- */
const MOTOS = [
  // SPORT — Ninja
  { img:"media/img/zx10r.png", brand:"Ninja", name:"ZX-10R",  cat:"Sport",   cc:998, ch:203, kg:207, prix:"19 800", line:"L'arme de piste homologuée pour la route." },
  { img:"media/img/zx6r.png", brand:"Ninja", name:"ZX-6R",   cat:"Sport",   cc:636, ch:124, kg:198, prix:"12 500", line:"Le supersport de référence, taillé pour les chronos." },
  { img:"media/img/zx4rr.png", brand:"Ninja", name:"ZX-4RR",  cat:"Sport",   cc:399, ch:80,  kg:189, prix:"11 200", line:"Un quatre-cylindres qui hurle jusqu'à 15 000 tr/min." },
  { img:"media/img/ninja650.png", brand:"Ninja", name:"650",     cat:"Sport",   cc:649, ch:68,  kg:193, prix:"8 600",  line:"Le sport-tourer accessible et polyvalent." },
  { img:"media/img/ninja500.png", brand:"Ninja", name:"500",     cat:"Sport",   cc:451, ch:45,  kg:171, prix:"6 500",  line:"La sportive idéale pour débuter sans s'ennuyer." },
  { img:"media/img/ninja125.png", brand:"Ninja", name:"125",     cat:"Sport",   cc:125, ch:15,  kg:148, prix:"5 200",  line:"Le permis A1 avec l'allure d'une vraie sportive." },

  // ROADSTER — Z
  { img:"media/img/z900.png", brand:"Z", name:"900",   cat:"Roadster", cc:948, ch:125, kg:212, prix:"10 600", line:"L'équilibre parfait du quatre-cylindres nu." },
  { img:"media/img/z650.png", brand:"Z", name:"650",   cat:"Roadster", cc:649, ch:68,  kg:188, prix:"8 200",  line:"Le twin nerveux, léger et joueur." },
  { img:"media/img/z500.png", brand:"Z", name:"500",   cat:"Roadster", cc:451, ch:45,  kg:168, prix:"6 300",  line:"Le roadster nouvelle génération, agile en ville." },
  { img:"media/img/z125.png", brand:"Z", name:"125",   cat:"Roadster", cc:125, ch:15,  kg:146, prix:"4 700",  line:"Le petit Z qui mord bien plus fort que sa taille." },

  // SUPERCHARGED — H2
  { img:"media/img/h2r.png", brand:"Ninja", name:"H2R",    cat:"Supercharged", cc:998, ch:310, kg:216, prix:"Circuit", line:"326 km/h. Réservée à la piste, sans compromis." },
  { img:"media/img/ninjah2.png", brand:"Ninja", name:"H2",     cat:"Supercharged", cc:998, ch:231, kg:238, prix:"31 000", line:"L'hypersport suralimentée homologuée route." },
  { img:"media/img/ninjah2sx.png", brand:"Ninja", name:"H2 SX",  cat:"Supercharged", cc:998, ch:200, kg:267, prix:"26 500", line:"Le sport-GT suralimenté, taillé pour avaler les kilomètres." },
  { img:"media/img/zh2.png", brand:"Z",     name:"H2",     cat:"Supercharged", cc:998, ch:200, kg:239, prix:"19 200", line:"Le roadster suralimenté qui défie la raison." },

  // AVENTURE — Versys / KLR
  { img:"media/img/versys1000SE.png", brand:"Versys", name:"1000 SE", cat:"Aventure", cc:1043, ch:120, kg:257, prix:"17 500", line:"Le grand voyage sans le moindre compromis." },
  { img:"media/img/versys650.png", brand:"Versys", name:"650",     cat:"Aventure", cc:649,  ch:66,  kg:216, prix:"9 400",  line:"La routière polyvalente, à l'aise partout." },
  { img:"media/img/versysx300.png", brand:"Versys", name:"X-300",   cat:"Aventure", cc:296,  ch:40,  kg:175, prix:"6 600",  line:"L'aventure format mini, jusqu'au bout du chemin." },
  { img:"media/img/KLR650.png", brand:"KLR",    name:"650",     cat:"Aventure", cc:652,  ch:42,  kg:211, prix:"7 600",  line:"La baroudeuse increvable, prête à tout, partout." },

  // CRUISER — Vulcan
  { img:"media/img/vulcanS.png", brand:"Vulcan", name:"S",            cat:"Cruiser", cc:649, ch:61, kg:229, prix:"8 100", line:"Le custom au twin sportif, ergonomie sur mesure." },
  { img:"media/img/vulcan900classic.png", brand:"Vulcan", name:"900 Classic",  cat:"Cruiser", cc:903, ch:54, kg:281, prix:"9 800", line:"Le V-twin à l'ancienne, couple et chrome." },
  { img:"media/img/eliminato450.png", brand:"Eliminator", name:"450",      cat:"Cruiser", cc:451, ch:45, kg:176, prix:"6 900", line:"Le power-cruiser léger, dessiné pour la ville." },

  // RÉTRO — RS / W
  { img:"media/img/z900rs.png", brand:"Z",  name:"900RS", cat:"Rétro", cc:948, ch:111, kg:215, prix:"12 900", line:"L'hommage moderne à la légendaire Z1." },
  { img:"media/img/z650rs.png", brand:"Z",  name:"650RS", cat:"Rétro", cc:649, ch:68,  kg:187, prix:"8 900",  line:"Le néo-rétro accessible au charme intemporel." },
  { img:"media/img/W800.png", brand:"W",  name:"800",   cat:"Rétro", cc:773, ch:52,  kg:226, prix:"10 400", line:"Le twin vertical au charme délicieusement vintage." },
];

const CATS = ["Tous","Sport","Roadster","Supercharged","Aventure","Cruiser","Rétro"];

/* ---- Illustrations vectorielles originales (une par type) ---- */
const W = (cx)=>`<circle class="bk-tire" cx="${cx}" cy="92" r="26"/><circle class="bk-rim" cx="${cx}" cy="92" r="16"/><circle class="bk-hub" cx="${cx}" cy="92" r="4"/><ellipse class="bk-shadow" cx="${cx}" cy="123" rx="29" ry="5"/>`;
const SVG = (inner)=>`<svg viewBox="0 0 240 132" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;

const BIKES = {
  Sport: SVG(`${W(52)}${W(190)}
    <path class="bk-acc" d="M52 92 L96 70 L104 78 L60 96 Z"/>
    <path class="bk-acc" d="M190 92 L168 58 L176 56 L196 90 Z"/>
    <path class="bk-body" d="M28 78 L70 58 L104 52 Q126 44 150 54 L178 64 L196 78 L182 80 L176 70 Q150 60 128 66 L100 70 L74 74 L48 80 Z"/>
    <path class="bk-acc" d="M178 64 L198 56 L200 66 L186 70 Z"/>
    <path class="bk-acc" d="M64 60 L88 53 L86 60 L66 66 Z"/>`),

  Roadster: SVG(`${W(52)}${W(190)}
    <path class="bk-acc" d="M52 92 L98 72 L106 80 L60 96 Z"/>
    <path class="bk-acc" d="M190 92 L172 56 L180 56 L196 90 Z"/>
    <rect class="bk-acc" x="96" y="66" width="40" height="20" rx="2"/>
    <path class="bk-body" d="M40 74 L72 60 L96 56 L138 54 L150 60 L150 66 L120 64 L96 68 L70 72 L52 78 Z"/>
    <path class="bk-body" d="M150 60 L172 52 L176 62 L154 66 Z"/>
    <circle class="bk-body" cx="176" cy="55" r="8"/>
    <path class="bk-gl" d="M178 50 L192 45"/>`),

  Aventure: SVG(`<circle class="bk-tire" cx="50" cy="94" r="28"/><circle class="bk-rim" cx="50" cy="94" r="17"/><circle class="bk-hub" cx="50" cy="94" r="4"/><ellipse class="bk-shadow" cx="50" cy="126" rx="31" ry="5"/>
    <circle class="bk-tire" cx="192" cy="94" r="28"/><circle class="bk-rim" cx="192" cy="94" r="17"/><circle class="bk-hub" cx="192" cy="94" r="4"/><ellipse class="bk-shadow" cx="192" cy="126" rx="31" ry="5"/>
    <path class="bk-acc" d="M50 94 L96 70 L104 78 L58 98 Z"/>
    <path class="bk-acc" d="M192 94 L176 48 L184 48 L198 92 Z"/>
    <path class="bk-body" d="M34 72 L66 54 L100 48 L150 46 L150 40 L178 44 L196 56 L186 60 L176 50 L150 52 L100 56 L70 64 L46 76 Z"/>
    <path class="bk-acc" d="M196 56 L214 58 L208 66 L192 62 Z"/>
    <path class="bk-acc" d="M150 40 L160 30 L166 40 L156 48 Z"/>
    <rect class="bk-acc" x="32" y="58" width="20" height="15" rx="2"/>`),

  Cruiser: SVG(`<circle class="bk-tire" cx="46" cy="94" r="26"/><circle class="bk-rim" cx="46" cy="94" r="16"/><circle class="bk-hub" cx="46" cy="94" r="4"/><ellipse class="bk-shadow" cx="46" cy="125" rx="29" ry="5"/>
    <circle class="bk-tire" cx="196" cy="94" r="26"/><circle class="bk-rim" cx="196" cy="94" r="16"/><circle class="bk-hub" cx="196" cy="94" r="4"/><ellipse class="bk-shadow" cx="196" cy="125" rx="29" ry="5"/>
    <path class="bk-acc" d="M196 94 L150 50 L158 48 L206 92 Z"/>
    <path class="bk-acc" d="M46 94 L92 78 L100 86 L54 98 Z"/>
    <path class="bk-body" d="M28 80 Q30 70 44 70 L70 70 L96 66 L120 60 L150 58 L150 66 L120 70 L96 74 L78 76 L60 78 Q40 80 28 80 Z"/>
    <path class="bk-acc" d="M96 74 L108 92 L100 92 L92 78 Z"/>
    <path class="bk-acc" d="M116 72 L128 92 L120 92 L112 76 Z"/>
    <path class="bk-gl" d="M152 52 L150 38 L168 36"/>
    <circle class="bk-body" cx="150" cy="54" r="6"/>`),

  "Rétro": SVG(`${W(52)}${W(190)}
    <path class="bk-acc" d="M52 92 L98 74 L106 82 L60 96 Z"/>
    <path class="bk-acc" d="M190 92 L174 58 L182 58 L196 90 Z"/>
    <path class="bk-body" d="M40 74 L70 64 L96 58 Q116 52 134 58 L150 64 L132 68 Q112 62 96 66 L72 72 L52 78 Z"/>
    <circle class="bk-body" cx="166" cy="60" r="11"/><circle class="bk-dk" cx="166" cy="60" r="6"/>
    <path class="bk-gl" d="M172 52 L186 48"/>`)
};
function bikeFor(cat){ return BIKES[cat] || BIKES.Sport; } // Supercharged -> sport profile

/* photo si disponible, sinon repli sur le dessin vectoriel */
function vizFor(m){
  return m.img
    ? `<img class="moto__photo" src="${m.img}" alt="${m.brand} ${m.name}" loading="lazy"
          onerror="this.outerHTML=BIKES[this.dataset.cat]||BIKES.Sport" data-cat="${m.cat}">`
    : bikeFor(m.cat);
}

/* ============================================================
   FOLIE — modules isolés, routage #hash, animations
   Chaque module tourne dans safe() : si l'un casse,
   les autres continuent de fonctionner.
   ============================================================ */

const REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v,a,b)=> v<a?a : v>b?b : v;
const lerp  = (a,b,t)=> a + (b-a)*t;
const easeOutExpo = t => t===1 ? 1 : 1 - Math.pow(2,-10*t);
function safe(label, fn){ try{ fn(); }catch(e){ console.warn("[kawa] "+label+" :", e); } }

/* compteur animé : "1972" -> roule jusqu'à 1972, "6×" -> 0..6 + × */
function animateCount(el){
  if(REDUCED) return;
  const raw = el.textContent.trim();
  const m = raw.match(/^(\d+)/);
  if(!m) return;
  const end = +m[1];
  const suffix = raw.slice(m[1].length);
  const start = end >= 1000 ? end - 180 : 0;
  const dur = 1100, t0 = performance.now();
  function step(now){
    const p = clamp((now - t0)/dur, 0, 1);
    const val = Math.round(lerp(start, end, easeOutExpo(p)));
    el.textContent = val + suffix;
    if(p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* piège de focus réutilisable (modale) */
function trapFocus(container){
  const sel = 'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])';
  function handle(e){
    if(e.key !== "Tab") return;
    const f = [...container.querySelectorAll(sel)].filter(el => el.offsetParent !== null);
    if(!f.length) return;
    const first = f[0], last = f[f.length-1];
    if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
  }
  container.addEventListener("keydown", handle);
  return ()=> container.removeEventListener("keydown", handle);
}

/* ---- 1. Navigation mobile ---- */
safe("nav", function(){
  const burger = document.querySelector(".burger");
  const links  = document.querySelector(".nav-links");
  if(!burger || !links) return;
  const mq = window.matchMedia("(max-width:720px)");
  const onChange = (cb)=>{ if(mq.addEventListener) mq.addEventListener("change", cb); else if(mq.addListener) mq.addListener(cb); };
  const setState = open=>{
    links.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    if(mq.matches) links.toggleAttribute("inert", !open);
  };
  const syncInert = ()=>{
    if(mq.matches){ if(!links.classList.contains("open")) links.setAttribute("inert",""); }
    else links.removeAttribute("inert");
  };
  syncInert();
  onChange(syncInert);
  burger.addEventListener("click", ()=> setState(!links.classList.contains("open")));
  links.querySelectorAll("a").forEach(a=> a.addEventListener("click", ()=> setState(false)));
  document.addEventListener("keydown", e=>{ if(e.key==="Escape" && links.classList.contains("open")) setState(false); });
});

/* ---- 2. Barre de progression + retour en haut ---- */
safe("progress", function(){
  const bar = document.createElement("div");
  bar.className = "scrollbar";
  document.body.appendChild(bar);

  const top = document.createElement("button");
  top.className = "totop"; top.type = "button"; top.innerHTML = "↑";
  top.setAttribute("aria-label", "Revenir en haut de la page");
  document.body.appendChild(top);
  top.addEventListener("click", ()=> window.scrollTo({ top:0, behavior: REDUCED ? "auto" : "smooth" }));

  let ticking = false;
  function update(){
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const p = max > 0 ? window.scrollY / max : 0;
    bar.style.width = (p*100).toFixed(2) + "%";
    top.classList.toggle("show", window.scrollY > 600);
    ticking = false;
  }
  window.addEventListener("scroll", ()=>{ if(!ticking){ ticking = true; requestAnimationFrame(update); } }, { passive:true });
  update();
});

/* ---- 3. Scroll reveal (observer + filets de sécurité) ---- */
safe("reveal", function(){
  const els = document.querySelectorAll(".sr");
  if(!els.length) return;
  const show = el => el.classList.add("in");
  if(!("IntersectionObserver" in window)){ els.forEach(show); return; }
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ show(e.target); io.unobserve(e.target); } });
  }, { threshold:0, rootMargin:"0px 0px -8% 0px" });
  els.forEach(el=> io.observe(el));
  const h = window.innerHeight || document.documentElement.clientHeight;
  els.forEach(el=>{ if(el.getBoundingClientRect().top < h*0.95) show(el); });
  setTimeout(()=> els.forEach(show), 2500);
});

/* ---- 4. Parallaxe du héros (souris + défilement) ---- */
safe("hero", function(){
  const hero = document.querySelector(".hero");
  if(!hero || REDUCED) return;
  const mark = hero.querySelector(".hero__mark");
  const slashes = hero.querySelector(".hero__slashes");
  let mx=0, my=0, tx=0, ty=0, scrollY=0;
  hero.addEventListener("pointermove", e=>{
    const r = hero.getBoundingClientRect();
    tx = ((e.clientX - r.left)/r.width  - 0.5);
    ty = ((e.clientY - r.top )/r.height - 0.5);
  });
  hero.addEventListener("pointerleave", ()=>{ tx=0; ty=0; });
  window.addEventListener("scroll", ()=>{ scrollY = window.scrollY; }, { passive:true });
  (function loop(){
    mx = lerp(mx, tx, 0.06); my = lerp(my, ty, 0.06);
    const sp = scrollY * 0.18;
    if(mark)    mark.style.transform    = `translateY(calc(-50% + ${ -my*22 + sp*0.5 }px)) translateX(${ -mx*30 }px)`;
    if(slashes) slashes.style.transform = `translate(${ mx*26 }px, ${ my*16 + sp }px)`;
    requestAnimationFrame(loop);
  })();
});

/* ---- 5. Marquee vivant : la vitesse réagit au défilement ---- */
safe("marquee", function(){
  const marquee = document.querySelector(".marquee");
  if(!marquee || REDUCED) return;
  const track = marquee.querySelector(".marquee__track");
  if(!track) return;
  marquee.classList.add("is-live");

  let half = track.scrollWidth / 2;
  const recalc = ()=> half = track.scrollWidth / 2;
  window.addEventListener("resize", recalc);
  setTimeout(recalc, 600); // après chargement des polices

  let offset = 0, vel = 0, lastY = window.scrollY;
  const BASE = 0.6; // px/frame au repos
  window.addEventListener("scroll", ()=>{
    const y = window.scrollY;
    vel += (y - lastY);          // accumule la « poussée » du défilement
    lastY = y;
  }, { passive:true });

  (function loop(){
    vel *= 0.90;                                  // amortissement
    const speed = BASE + vel * 0.16;              // vitesse = repos + élan
    offset -= speed;
    if(half > 0){
      if(offset <= -half) offset += half;
      if(offset > 0)      offset -= half;
    }
    track.style.transform = `translate3d(${offset}px,0,0)`;
    marquee.classList.toggle("boosting", Math.abs(vel) > 6);
    requestAnimationFrame(loop);
  })();
});

/* ---- 6. Compteurs animés (stats accueil) ---- */
safe("counters", function(){
  const row = document.querySelector(".year-row");
  if(!row) return;
  const nums = row.querySelectorAll(".y b");
  if(!nums.length) return;
  if(!("IntersectionObserver" in window) || REDUCED){ return; }
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ nums.forEach(animateCount); io.disconnect(); } });
  }, { threshold:0.4 });
  io.observe(row);
});

/* ---- 7. Frise du temps animée (histoire) ---- */
safe("timeline", function(){
  const timeline = document.querySelector(".timeline");
  if(!timeline) return;
  const milestones = [...timeline.querySelectorAll(".ms")];
  const fill = document.createElement("span");
  fill.className = "timeline__fill";
  timeline.appendChild(fill);

  if(REDUCED){
    fill.style.height = timeline.offsetHeight + "px";
    milestones.forEach(m=> m.classList.add("lit"));
    return;
  }

  let ticking = false;
  function update(){
    const r = timeline.getBoundingClientRect();
    const mid = window.innerHeight * 0.5;
    const h = clamp(mid - r.top, 0, timeline.offsetHeight);
    fill.style.height = h + "px";
    milestones.forEach(m=>{
      const dot = m.querySelector(".ms__dot");
      const dr = (dot || m).getBoundingClientRect();
      if(dr.top + dr.height/2 < mid){
        if(!m.classList.contains("lit")){
          m.classList.add("lit");
          const y = m.querySelector(".ms__year");
          if(y) animateCount(y);
        }
      }
    });
    ticking = false;
  }
  window.addEventListener("scroll", ()=>{ if(!ticking){ ticking = true; requestAnimationFrame(update); } }, { passive:true });
  window.addEventListener("resize", update);
  update();
});

/* ============================================================
   8. PAGE MODÈLES — routage #hash, filtres, tilt, modale
   ============================================================ */
safe("models", function(){
  const grid = document.getElementById("grid");
  if(!grid) return;

  const chipsWrap   = document.getElementById("chips");
  const searchInput = document.getElementById("search");
  const sortSel     = document.getElementById("sort");
  const countEl     = document.getElementById("count");
  const maxCh = Math.max(...MOTOS.map(m=>m.ch));
  const maxCc = Math.max(...MOTOS.map(m=>m.cc));

  /* --- état lu depuis #hash (robuste en file://) avec repli sur ?query --- */
  function readState(){
    const h = new URLSearchParams(location.hash.replace(/^#/, ""));
    const q = new URLSearchParams(location.search);
    const cat = h.get("cat") || q.get("cat") || "Tous";
    return { cat: CATS.includes(cat) ? cat : "Tous", query: h.get("q") || q.get("q") || "" };
  }
  let { cat: activeCat, query } = readState();
  let sortBy = "default";

  function writeState(){
    try{
      const p = new URLSearchParams();
      if(activeCat !== "Tous") p.set("cat", activeCat);
      if(query.trim())         p.set("q", query.trim());
      const hash = p.toString() ? "#"+p.toString() : location.pathname;
      history.replaceState(null, "", hash);
    }catch(e){ /* file:// peut bloquer : sans gravité */ }
  }

  /* --- chips avec compteur --- */
  const countFor = c => c==="Tous" ? MOTOS.length : MOTOS.filter(m=>m.cat===c).length;
  CATS.forEach(c=>{
    const b = document.createElement("button");
    b.className = "chip" + (c===activeCat ? " active" : "");
    b.innerHTML = `${c} <span class="n">${countFor(c)}</span>`;
    b.dataset.cat = c;
    b.setAttribute("aria-pressed", c===activeCat ? "true" : "false");
    b.addEventListener("click", ()=> setCat(c));
    chipsWrap.appendChild(b);
  });
  function syncChips(){
    chipsWrap.querySelectorAll(".chip").forEach(x=>{
      const on = x.dataset.cat === activeCat;
      x.classList.toggle("active", on);
      x.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  function setCat(c){ activeCat = c; syncChips(); writeState(); render(); }

  /* --- recherche + bouton effacer --- */
  if(query) searchInput.value = query;
  const searchBox = searchInput.closest(".search");
  const clearBtn = document.createElement("button");
  clearBtn.type = "button"; clearBtn.className = "clear";
  clearBtn.setAttribute("aria-label", "Effacer la recherche");
  clearBtn.innerHTML = "×";
  searchBox.appendChild(clearBtn);
  const syncClear = ()=> searchBox.classList.toggle("has-value", !!searchInput.value);
  clearBtn.addEventListener("click", ()=>{ query=""; searchInput.value=""; searchInput.focus(); syncClear(); writeState(); render(); });
  syncClear();
  searchInput.addEventListener("input", ()=>{ query = searchInput.value; syncClear(); writeState(); render(); });
  sortSel.addEventListener("change", ()=>{ sortBy = sortSel.value; render(); });

  /* --- réagir au changement de #hash (liens internes #cat=) --- */
  window.addEventListener("hashchange", ()=>{
    const s = readState();
    activeCat = s.cat; query = s.query;
    searchInput.value = query; syncClear(); syncChips(); render();
  });

  function matches(m){
    const inCat = activeCat==="Tous" || m.cat===activeCat;
    const q = query.trim().toLowerCase();
    const hay = (m.brand+" "+m.name+" "+m.cat+" "+m.line+" "+m.cc).toLowerCase();
    return inCat && (!q || hay.includes(q));
  }
  function sorter(a,b){
    if(sortBy==="power") return b.ch - a.ch;
    if(sortBy==="price"){
      const pa = parseInt(a.prix.replace(/\D/g,"")) || 999999;
      const pb = parseInt(b.prix.replace(/\D/g,"")) || 999999;
      return pa - pb;
    }
    if(sortBy==="az") return (a.brand+a.name).localeCompare(b.brand+b.name);
    return 0;
  }
  function card(m){
    const hasPrice = /\d/.test(m.prix);
    const priceVal = hasPrice ? "€"+m.prix : m.prix;
    const priceLbl = hasPrice ? "à partir de" : "exclusif";
    return `
      <article class="moto" data-cc="${m.cc}" data-idx="${MOTOS.indexOf(m)}" tabindex="0" role="button" aria-label="Voir la fiche ${m.brand} ${m.name}">
        <div class="moto__img">${vizFor(m)}<span class="moto__tag">${m.cat}</span></div>
        <div class="moto__body" data-cc="${m.cc}">
          <div class="moto__brand">${m.brand}</div>
          <div class="moto__name">${m.name}</div>
          <p class="moto__line">${m.line}</p>
          <div class="moto__specs">
            <div class="s"><b>${m.cc}</b><span>cm³</span></div>
            <div class="s power"><b>${m.ch}</b><span>ch</span></div>
            <div class="s"><b>${m.kg}</b><span>kg</span></div>
            <div class="s price"><b>${priceVal}</b><span>${priceLbl}</span></div>
          </div>
        </div>
      </article>`;
  }

  let tilted = null;
  function render(){
    tilted = null;
    const list = MOTOS.filter(matches).sort(sorter);
    countEl.innerHTML = `<b>${list.length}</b> modèle${list.length>1?"s":""}${activeCat!=="Tous"?" — "+activeCat:""}`;
    if(!list.length){
      grid.innerHTML = `<div class="empty" style="grid-column:1/-1">
          <h3>Aucun modèle trouvé</h3>
          <p>Essayez un autre type ou un autre terme de recherche.</p>
          <button class="btn btn--lime" id="reset">Réinitialiser <span class="arr">→</span></button>
        </div>`;
      document.getElementById("reset").addEventListener("click", ()=>{
        activeCat="Tous"; query=""; searchInput.value=""; syncClear(); syncChips(); writeState(); render();
      });
      return;
    }
    grid.innerHTML = list.map(card).join("");
    grid.querySelectorAll(".moto").forEach((el,i)=>{ el.style.animationDelay = (i*40)+"ms"; });
  }

  /* --- tilt 3D des cartes (souris) --- */
  if(!REDUCED){
    grid.addEventListener("pointermove", e=>{
      const c = e.target.closest(".moto");
      if(c !== tilted && tilted){ tilted.style.transform = ""; tilted = null; }
      if(!c) return;
      const r = c.getBoundingClientRect();
      const px = (e.clientX - r.left)/r.width  - 0.5;
      const py = (e.clientY - r.top )/r.height - 0.5;
      c.style.transform = `perspective(820px) rotateY(${px*7}deg) rotateX(${-py*7}deg) translateY(-7px)`;
      tilted = c;
    });
    grid.addEventListener("pointerleave", ()=>{ if(tilted){ tilted.style.transform=""; tilted=null; } });
  }

  /* --- modale détail --- */
  const modal = document.getElementById("modal");
  let lastFocused = null, releaseTrap = null;

  function detailHTML(m){
    const hasPrice = /\d/.test(m.prix);
    const priceVal = hasPrice ? "€"+m.prix : m.prix;
    const priceLbl = hasPrice ? "à partir de" : "exclusif";
    const ratio = (m.kg / m.ch).toFixed(1);
    return `
      <div class="detail">
        <div class="detail__top">
          <span class="moto__tag">${m.cat}</span>
          <div class="detail__brand">${m.brand}</div>
          <div class="detail__name" id="modalName">${m.name}</div>
          <div class="detail__viz" aria-hidden="true">${vizFor(m)}</div>
        </div>
        <div class="detail__body">
          <p class="detail__line">${m.line}</p>
          <div class="bars">
            <div class="bar">
              <div class="bar__head"><span>Puissance</span><b>${m.ch} ch</b></div>
              <div class="bar__track"><span class="bar__fill" data-w="${Math.round(m.ch/maxCh*100)}"></span></div>
            </div>
            <div class="bar">
              <div class="bar__head"><span>Cylindrée</span><b>${m.cc} cm³</b></div>
              <div class="bar__track"><span class="bar__fill" data-w="${Math.round(m.cc/maxCc*100)}"></span></div>
            </div>
          </div>
          <div class="moto__specs">
            <div class="s"><b>${m.cc}</b><span>cm³</span></div>
            <div class="s power"><b>${m.ch}</b><span>ch</span></div>
            <div class="s"><b>${m.kg}</b><span>kg</span></div>
            <div class="s price"><b>${priceVal}</b><span>${priceLbl}</span></div>
          </div>
          <p class="detail__ratio">Rapport poids/puissance : <b>${ratio} kg/ch</b></p>
          <div class="detail__cta">
            <button class="btn btn--lime" type="button" data-setcat="${m.cat}">Voir la gamme ${m.cat} <span class="arr">→</span></button>
            <button class="btn btn--ghost" type="button" data-close>Fermer</button>
          </div>
        </div>
      </div>`;
  }
  function openDetail(m){
    if(!modal) return;
    lastFocused = document.activeElement;
    document.getElementById("modalContent").innerHTML = detailHTML(m);
    modal.hidden = false;
    document.body.classList.add("modal-open");
    releaseTrap = trapFocus(modal);
    modal.querySelector(".modal__close").focus();
    if(!REDUCED) requestAnimationFrame(()=> modal.querySelectorAll(".bar__fill").forEach(f=>{ f.style.width = f.dataset.w + "%"; }));
    else modal.querySelectorAll(".bar__fill").forEach(f=>{ f.style.width = f.dataset.w + "%"; });
  }
  function closeDetail(){
    if(!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if(releaseTrap){ releaseTrap(); releaseTrap = null; }
    if(lastFocused && lastFocused.focus) lastFocused.focus();
  }
  if(modal){
    modal.addEventListener("click", e=>{
      if(e.target.closest("[data-close]")){ closeDetail(); return; }
      const setBtn = e.target.closest("[data-setcat]");
      if(setBtn){ closeDetail(); setCat(setBtn.dataset.setcat); window.scrollTo({ top:0, behavior: REDUCED?"auto":"smooth" }); }
    });
    document.addEventListener("keydown", e=>{ if(e.key==="Escape") closeDetail(); });
  }
  grid.addEventListener("click", e=>{
    const c = e.target.closest(".moto");
    if(c) openDetail(MOTOS[+c.dataset.idx]);
  });
  grid.addEventListener("keydown", e=>{
    if(e.key!=="Enter" && e.key!==" ") return;
    const c = e.target.closest(".moto");
    if(c){ e.preventDefault(); openDetail(MOTOS[+c.dataset.idx]); }
  });

  render();
});

/* ============================================================
   9. Sélecteur de thème (Circuit · Showroom · Rétro 72)
   Persistant via localStorage, sans flash au chargement.
   ============================================================ */
safe("theme", function(){
  const root = document.documentElement;
  const btns = [...document.querySelectorAll("[data-theme-set]")];
  if(!btns.length) return;
  const THEMES = ["circuit", "showroom", "retro"];
  const META = { circuit:"#0B0C0B", showroom:"#F4F1E9", retro:"#E9E2CF" };
  const cur = () => root.getAttribute("data-theme") || "circuit";

  function apply(name, save){
    if(!THEMES.includes(name)) name = "circuit";
    if(name === "circuit") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", name);
    btns.forEach(b => b.setAttribute("aria-pressed", b.dataset.themeSet === name ? "true" : "false"));
    const meta = document.querySelector('meta[name="theme-color"]');
    if(meta) meta.setAttribute("content", META[name]);
    if(save){ try{ localStorage.setItem("kawa-theme", name); }catch(e){} }
  }
  apply(cur(), false);                                   // resynchronise l'état des boutons
  btns.forEach(b => b.addEventListener("click", () => apply(b.dataset.themeSet, true)));
});

/* ---- 10. Compteurs de la bande de stats ---- */
safe("statcount", function(){
  const els = [...document.querySelectorAll("[data-count]")];
  if(!els.length) return;
  if(REDUCED || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ animateCount(e.target); io.unobserve(e.target); } });
  }, { threshold:0.5 });
  els.forEach(el => io.observe(el));
});
