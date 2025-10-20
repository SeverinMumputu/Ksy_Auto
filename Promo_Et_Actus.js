  // Hamburger toggle
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav-links');
  hamburger.addEventListener('click', () => {
    const shown = navLinks.classList.toggle('show');
    hamburger.setAttribute('aria-expanded', shown ? 'true' : 'false');
  });
  // Simple cart counter demo (à remplacer par ton backend)
  let cartCount = 0;
  const badge = document.getElementById('cart-badge');
  function updateBadge(){
    badge.textContent = cartCount;
    // petit effet
    badge.animate([{ transform:'scale(1.0)' }, { transform:'scale(1.15)' }, { transform:'scale(1.0)' }], { duration:180, easing:'ease-out' });
  }
  function addToCart(){ cartCount++; updateBadge(); }
//  document.getElementById('simulate').addEventListener('click', addToCart);

/* ==========================
   DATA (demo)
   ========================== */
const announcements = [
  { id:1, title:"Stock limité – Turbines reconditionnées", label:"⚡Urgent", type:"urgent", img:"https://dummyimage.com/900x500/1e5ebd/ffffff&text=Turbines", excerpt:"Quantités limitées, réservez dès maintenant avant rupture.", vendor:"Garage Elite"},
  { id:2, title:"Nouveau stock: Batteries Bosch 70Ah", label:"🆕Nouveau", type:"new", img:"https://dummyimage.com/900x500/ffd24a/000000&text=Batteries", excerpt:"Arrivage frais — disponible en magasin et en ligne.", vendor:"Pièces Express"},
  { id:3, title:"Livraison gratuite dès 50 000 FCFA", label:"🏷️Offre", type:"offer", img:"https://dummyimage.com/900x500/1e5ebd/ffffff&text=Livraison", excerpt:"Profitez de la livraison gratuite pour vos commandes elegibles.", vendor:"KSY Auto Market"}
];
const promotions = [
  { id:1, title:"Phare LED Audi A4", oldPrice:"150 000 FCFA", price:"120 000 FCFA", vendor:"Auto Parts Dakar", discount:20, img:"https://dummyimage.com/800x500/1e5ebd/ffffff&text=Phare+Audi", desc:"Phare avant LED haute performance, homologué, installation plug & play. Luminosité et portée optimisées pour sécurité nocturne."},
  { id:2, title:"Turbine BMW Série 3", oldPrice:"1 350 000 FCFA", price:"945 000 FCFA", vendor:"Garage Elite", discount:30, img:"https://dummyimage.com/800x500/1e5ebd/ffffff&text=Turbine+BMW", desc:"Turbine reconditionnée, contrôle qualité complet, équilibrage dynamique, garantie 3 mois."},
  { id:3, title:"Batterie Bosch 70Ah", oldPrice:"55 000 FCFA", price:"46 750 FCFA", vendor:"Pièces Express", discount:15, img:"https://dummyimage.com/800x500/ffd24a/000000&text=Batterie+Bosch", desc:"Batterie longue durée, démarre à froid amélioré, garantie 12 mois."},
  { id:4, title:"Kit de frein premium", oldPrice:"133 000 FCFA", price:"119 700 FCFA", vendor:"BrakeCenter", discount:10, img:"https://dummyimage.com/800x500/1e5ebd/ffffff&text=Kit+Frein", desc:"Kit complet avec disques et plaquettes premium pour performance accrue."}
];
const news = [
  { id:1, title:"Comment choisir un phare LED ?", excerpt:"Guide complet pour sélectionner le bon phare adapté à votre véhicule et votre budget.", img:"https://dummyimage.com/800x500/1e5ebd/ffffff&text=Guide+Phare", date:"2025-08-10", author:"Équipe KSY", full:"Article complet: choisir un phare LED... (contenu détaillé pour démonstration)."},
  { id:2, title:"Entretien hivernal : checklist", excerpt:"Préparez votre voiture pour l'hiver avec notre checklist simple et efficace.", img:"https://dummyimage.com/800x500/1e5ebd/ffffff&text=Checklist+Hiver", date:"2025-07-02", author:"MecaTeam", full:"Checklist complète: vérifier batterie, pneus, liquides... (contenu détaillé)."},
  { id:3, title:"Pourquoi reconditionner une turbine ?", excerpt:"Avantages, coûts et garanties pour une turbine reconditionnée.", img:"https://dummyimage.com/800x500/1e5ebd/ffffff&text=Turbine+Reconditionnee", date:"2025-06-21", author:"Garage Tips", full:"Le reconditionnement permet de... (contenu détaillé)."}
];
/* ==========================
   HELPERS
   ========================== */
function el(tag, cls) { const d = document.createElement(tag); if(cls) d.className = cls; return d; }
function escapeHtml(s){ return String(s).replace(/[&<>"']/g, c=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
/* ==========================
   ANNOUNCEMENTS CAROUSEL
   ========================== */
const annTrack = document.getElementById('annTrack');
const annDots = document.getElementById('annDots');
let annIndex = 0;
let annTimer = null;
function renderAnnouncements(){
  announcements.forEach((a,i)=>{
    const card = el('article','ann-card');
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div style="display:flex;gap:10px;align-items:center">
          <div style="background:linear-gradient(90deg,var(--blue),var(--yellow));padding:6px 10px;border-radius:8px;font-weight:800;color:#fff">${escapeHtml(a.label)}</div>
          <div style="font-weight:800">${escapeHtml(a.title)}</div>
        </div>
      </div>
      <img src="${a.img}" alt="${escapeHtml(a.title)}">
      <div class="ann-meta"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M3 12h18" stroke="#6b7280" stroke-width="1.6" stroke-linecap="round"/></svg><div style="color:var(--muted);font-weight:700">${escapeHtml(a.vendor)}</div></div>
      <div style="color:#222">${escapeHtml(a.excerpt)}</div>
      <div class="ann-actions" style="margin-top:auto">
        <button class="btn btn-ghost" data-id="${a.id}" aria-label="En savoir plus annonce ${a.id}">En savoir</button>
      </div>
    `;
    // heart
    const heart = el('button','heart');
    heart.setAttribute('aria-label','Ajouter aux favoris');
    heart.innerHTML = `<svg viewBox="0 0 24 24"><path d="M12 21s-7-4.35-9-7.19C-0.59 9.59 3 5 6 5c2.2 0 3.5 1.75 3.5 1.75S11.8 5 14 5c3 0 6.59 4.59 3 8.81C19 16.65 12 21 12 21z"/></svg>`;
    heart.addEventListener('click', ()=> heart.classList.toggle('active'));
    card.appendChild(heart);
    annTrack.appendChild(card);
    const dot = el('button');
    dot.addEventListener('click', ()=> { annIndex = i; updateAnnPos(); resetAnnTimer(); });
    if(i===0) dot.classList.add('active');
    annDots.appendChild(dot);
  });
}
function updateAnnPos(){
  const c = annTrack.children[0];
  if(!c) return;
  const w = c.getBoundingClientRect().width + 12;
  annTrack.style.transform = `translateX(-${annIndex * w}px)`;
  Array.from(annDots.children).forEach((d,i)=> d.classList.toggle('active', i===annIndex));
}
function startAnnAuto(){ annTimer = setInterval(()=>{ annIndex = (annIndex+1)%announcements.length; updateAnnPos(); }, 3500); }
function resetAnnTimer(){ clearInterval(annTimer); startAnnAuto(); }
annTrack.addEventListener('mouseenter', ()=> clearInterval(annTimer));
annTrack.addEventListener('mouseleave', ()=> startAnnAuto());
/* ==========================
   PROMOTIONS CAROUSEL
   ========================== */
const promoTrack = document.getElementById('promoTrack');
const promoDots = document.getElementById('promoDots');
let promoIndex = 0;
let promoTimer = null;
function renderPromotions(){
  promotions.forEach((p,i)=>{
    const card = el('article','promo-card');
    card.innerHTML = `
      <img src="${p.img}" alt="${escapeHtml(p.title)}">
      <div style="display:flex;gap:8px;align-items:center"><h3 class="promo-title">${escapeHtml(p.title)}</h3><div class="badge">${p.discount}%</div></div>
      <div class="price-row"><div class="old-price">${p.oldPrice || ''}</div><div class="new-price">${escapeHtml(p.price)}</div></div>
      <div class="info-row"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M3 12h18" stroke="#6b7280" stroke-width="1.6" stroke-linecap="round"/></svg><div style="font-weight:700;color:var(--muted)">${escapeHtml(p.vendor)}</div></div>
      <div class="promo-actions">
        <button class="btn btn-cart" data-id="${p.id}" aria-label="Ajouter au panier promotion ${p.id}">Ajouter au panier</button>
        <button class="btn btn-ghost" data-id="${p.id}-info" aria-label="En savoir plus promotion ${p.id}">En savoir</button>
      </div>
      <div class="card-extra" id="promo-extra-${p.id}">${escapeHtml(p.desc)}</div>
    `;
    // heart
    const heart = el('button','heart');
    heart.setAttribute('aria-label','Ajouter aux favoris');
    heart.innerHTML = `<svg viewBox="0 0 24 24"><path d="M12 21s-7-4.35-9-7.19C-0.59 9.59 3 5 6 5c2.2 0 3.5 1.75 3.5 1.75S11.8 5 14 5c3 0 6.59 4.59 3 8.81C19 16.65 12 21 12 21z"/></svg>`;
    heart.addEventListener('click', ()=> heart.classList.toggle('active'));
    card.appendChild(heart);
    promoTrack.appendChild(card);
    // dot
    const dot = el('button');
    dot.addEventListener('click', ()=> { promoIndex = i; updatePromoPos(); resetPromoTimer(); });
    if(i===0) dot.classList.add('active');
    promoDots.appendChild(dot);
  });
  // attach info toggles and cart actions using event delegation
  promoTrack.addEventListener('click', (e)=>{
    const btn = e.target.closest('[data-id]');
    if(!btn) return;
    const id = btn.getAttribute('data-id');
    // cart button id is numeric
    if(/^\d+$/.test(id)){
      // Add to cart demo
      btn.textContent = 'Ajouté ✓';
      setTimeout(()=> btn.textContent = 'Ajouter au panier', 1200);
      return;
    }
    // info button like "2-info"
    if(id.endsWith('-info')){
      const pid = id.split('-')[0];
      const extra = document.getElementById('promo-extra-' + pid);
      extra.classList.toggle('open');
    }
  });
}
function updatePromoPos(){
  const c = promoTrack.children[0];
  if(!c) return;
  const w = c.getBoundingClientRect().width + 16;
  promoTrack.style.transform = `translateX(-${promoIndex * w}px)`;
  Array.from(promoDots.children).forEach((d,i)=> d.classList.toggle('active', i===promoIndex));
}
function startPromoAuto(){ promoTimer = setInterval(()=>{ promoIndex = (promoIndex+1) % promotions.length; updatePromoPos(); }, 4200); }
function resetPromoTimer(){ clearInterval(promoTimer); startPromoAuto(); }
promoTrack.addEventListener('mouseenter', ()=> clearInterval(promoTimer));
promoTrack.addEventListener('mouseleave', ()=> startPromoAuto());
/* ==========================
   NEWS GRID (read more toggles)
   ========================== */
const newsGrid = document.getElementById('newsGrid');
function renderNews(){
  news.forEach(n=>{
    const card = el('article','news-card');
    card.innerHTML = `
      <img src="${n.img}" alt="${escapeHtml(n.title)}">
      <h3 class="news-title">${escapeHtml(n.title)}</h3>
      <div class="news-meta"><svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 7v5l3 2" stroke="#6b7280" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><div style="font-weight:700;color:var(--muted)">${escapeHtml(n.date)} • ${escapeHtml(n.author)}</div></div>
      <p class="news-excerpt">${escapeHtml(n.excerpt)}</p>
      <div style="text-align:right;margin-top:6px">
        <button class="btn btn-ghost" data-id="news-${n.id}" aria-label="Lire la suite ${n.title}">Lire la suite</button>
      </div>
      <div class="news-extra" id="news-extra-${n.id}">${escapeHtml(n.full)}</div>
    `;
    const heart = el('button','heart');
    heart.setAttribute('aria-label','Ajouter aux favoris');
    heart.innerHTML = `<svg viewBox="0 0 24 24"><path d="M12 21s-7-4.35-9-7.19C-0.59 9.59 3 5 6 5c2.2 0 3.5 1.75 3.5 1.75S11.8 5 14 5c3 0 6.59 4.59 3 8.81C19 16.65 12 21 12 21z"/></svg>`;
    heart.addEventListener('click', ()=> heart.classList.toggle('active'));
    card.appendChild(heart);
    newsGrid.appendChild(card);
  });
  // delegate news read more
  newsGrid.addEventListener('click', (e)=>{
    const btn = e.target.closest('[data-id]');
    if(!btn) return;
    const id = btn.getAttribute('data-id');
    if(id && id.startsWith('news-')){
      const nid = id.split('-')[1];
      document.getElementById('news-extra-' + nid).classList.toggle('open');
    }
  });
}
/* ==========================
   INIT all
   ========================== */
renderAnnouncements();
startAnnAuto();
renderPromotions();
startPromoAuto();
renderNews();
/* Accessibility keyboard nav for dots (promo and ann) */
promoDots.addEventListener('keydown', (e)=>{
  if(e.key==='ArrowLeft'){ promoIndex = Math.max(0,promoIndex-1); updatePromoPos(); resetPromoTimer(); }
  if(e.key==='ArrowRight'){ promoIndex = Math.min(promotions.length-1,promoIndex+1); updatePromoPos(); resetPromoTimer(); }
});
annDots.addEventListener('keydown', (e)=>{
  if(e.key==='ArrowLeft'){ annIndex = Math.max(0,annIndex-1); updateAnnPos(); resetAnnTimer(); }
  if(e.key==='ArrowRight'){ annIndex = Math.min(announcements.length-1,annIndex+1); updateAnnPos(); resetAnnTimer(); }
});