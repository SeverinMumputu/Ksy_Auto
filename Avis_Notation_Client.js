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
   SIMULATION DES PIÈCES
========================== */
const samplePieces = [
  {id:1, title:"Phare LED Audi A4", price:120000, img:"https://dummyimage.com/800x500/1e5ebd/ffffff&text=Phare+Audi", vendor:"Auto Parts Dakar"},
  {id:2, title:"Turbine BMW Série 3", price:945000, img:"https://dummyimage.com/800x500/1e5ebd/ffffff&text=Turbine+BMW", vendor:"Garage Elite"},
  {id:3, title:"Batterie Bosch 70Ah", price:46750, img:"https://dummyimage.com/800x500/ffd24a/000000&text=Batterie+Bosch", vendor:"Pièces Express"},
  {id:4, title:"Kit de frein premium", price:119700, img:"https://dummyimage.com/800x500/1e5ebd/ffffff&text=Kit+Frein", vendor:"BrakeCenter"}
];
/* ==========================
   RENDER CARDS
========================== */
const favoritesGrid = document.getElementById('favoritesGrid');
let total = 0;
function renderFavorites(){
  favoritesGrid.innerHTML = "";
  samplePieces.forEach(p=>{
    const card = document.createElement('article');
    card.className = "fav-card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.title}">
      <h3 class="fav-title">${p.title}</h3>
      <div class="fav-info">
        <span>${p.vendor}</span>
        <span class="fav-price">${p.price.toLocaleString()} FCFA</span>
      </div>
      <div class="fav-actions">
        <button class="btn-cart" aria-label="Ajouter au panier ${p.title}">Ajouter au panier</button>
      </div>
      <button class="heart" aria-label="Ajouter aux favoris">
        <svg viewBox="0 0 24 24"><path d="M12 21s-7-4.35-9-7.19C-0.59 9.59 3 5 6 5c2.2 0 3.5 1.75 3.5 1.75S11.8 5 14 5c3 0 6.59 4.59 3 8.81C19 16.65 12 21 12 21z"/></svg>
      </button>
    `;
    const heartBtn = card.querySelector('.heart');
    heartBtn.classList.add('active'); // déjà dans les favoris
    heartBtn.addEventListener('click', ()=>{
      heartBtn.classList.toggle('active');
      if(heartBtn.classList.contains('active')){
        total += p.price;
      } else {
        total -= p.price;
      }
      updateTotal();
    });
    const cartBtn = card.querySelector('.btn-cart');
    cartBtn.addEventListener('click', ()=>{
      cartBtn.textContent = 'Ajouté ✓';
      setTimeout(()=> cartBtn.textContent = 'Ajouter au panier', 1200);
    });
    favoritesGrid.appendChild(card);
  });
  updateTotal();
}
function updateTotal(){
  document.getElementById('favTotal').textContent = `Total : ${total.toLocaleString()} FCFA`;
}
renderFavorites();