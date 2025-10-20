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

  
const brandsData = {
  A: ["Audi","Alfa Romeo","Abarth"],
  B: ["BMW","Bentley"],
  C: ["Chevrolet","Citroën"],
  D: ["Dacia","Dodge"],
  F: ["Fiat","Ford","Ferrari"],
  H: ["Honda","Hyundai"],
  J: ["Jaguar","Jeep"],
  K: ["Kia"],
  L: ["Land-Rover","Lexus","Lamborghini"],
  M: ["Mercedes","Mazda","Mitsubishi"],
  N: ["Nissan"],
  O: ["Opel"],
  P: ["Peugeot","Porsche"],
  R: ["Renault","Rolls Royce"],
  S: ["Suzuki", "Subaru"],
  T: ["Toyota"],
  V: ["Volkswagen","Volvo"],
  W: ["Wiesmann"],
  Z: ["Zeppelin"]
};
const products = [
  { brand:"Audi", name:"Phare Avant Audi A4", price:"120 000 FCFA", compatibility:"Audi A4 2016-2021", vendor:"Auto Parts Dakar", condition:"Neuf", description:"Phare avant LED haute performance, homologué, installation plug & play. Luminosité et portée optimisées pour sécurité nocturne.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Audi+Phare+1",
    "https://dummyimage.com/600x400/1e5ebd/ffffff&text=Audi+Phare+2",
    "https://dummyimage.com/600x400/ffd24a/000000&text=Audi+Phare+3"
  ]},
    { brand:"Alfa Romeo", name:"Phare Avant Alfa Romeo A4", price:"120 000 FCFA", compatibility:"Audi A4 2016-2021", vendor:"Auto Parts Dakar", condition:"Neuf", description:"Phare avant LED haute performance, homologué, installation plug & play. Luminosité et portée optimisées pour sécurité nocturne.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=AlfaRomeo+Phare+1",
    "https://dummyimage.com/600x400/1e5ebd/ffffff&text=AlfaRomeo+Phare+2",
    "https://dummyimage.com/600x400/ffd24a/000000&text=AlfaRomeo+Phare+3"
  ]},
   { brand:"Abarth", name:"Phare Avant Abarth A4", price:"120 000 FCFA", compatibility:"Audi A4 2016-2021", vendor:"Auto Parts Dakar", condition:"Neuf", description:"Phare avant LED haute performance, homologué, installation plug & play. Luminosité et portée optimisées pour sécurité nocturne.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Abarth+Phare+1",
    "https://dummyimage.com/600x400/1e5ebd/ffffff&text=Abarth+Phare+2",
    "https://dummyimage.com/600x400/ffd24a/000000&text=Abarth+Phare+3"
  ]},
  { brand:"BMW", name:"Turbine BMW Série 3", price:"950 000 FCFA", compatibility:"BMW E90 2012-2017", vendor:"Garage Elite", condition:"Occasion", description:"Turbine reconditionnée, contrôle qualité complet, équilibrage dynamique, garantie 3 mois.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=BMW+Turbine",
    "https://dummyimage.com/600x400/1e5ebd/ffffff&text=BMW+Turbine+2"
  ]},
    { brand:"Bentley", name:"Turbine Bentley Série 3", price:"950 000 FCFA", compatibility:"BMW E90 2012-2017", vendor:"Garage Elite", condition:"Occasion", description:"Turbine reconditionnée, contrôle qualité complet, équilibrage dynamique, garantie 3 mois.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Bentley+Turbine",
    "https://dummyimage.com/600x400/1e5ebd/ffffff&text=Bentley+Turbine+2"
  ]},
  { brand:"Chevrolet", name:"Moteur Chevrolet Corolla", price:"1 200 000 FCFA", compatibility:"Toyota Corolla 2016-2021", vendor:"MecaShop Sénégal", condition:"Bon état", description:"Moteur d'origine Toyota, faible kilométrage, vérifié et prêt à monter. Fourniture de joints inclus.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Chevrolet+Moteur"
  ]},
  { brand:"Citroën", name:"Moteur Citroën Corolla", price:"1 200 000 FCFA", compatibility:"Toyota Corolla 2016-2021", vendor:"MecaShop Sénégal", condition:"Bon état", description:"Moteur d'origine Toyota, faible kilométrage, vérifié et prêt à monter. Fourniture de joints inclus.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Citroën+Moteur"
  ]},
  { brand:"Dacia", name:"Moteur Dacia Corolla", price:"1 200 000 FCFA", compatibility:"Toyota Corolla 2016-2021", vendor:"MecaShop Sénégal", condition:"Bon état", description:"Moteur d'origine Toyota, faible kilométrage, vérifié et prêt à monter. Fourniture de joints inclus.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Dacia+Moteur"
  ]},
  { brand:"Dodge", name:"Moteur Dodge Corolla", price:"1 200 000 FCFA", compatibility:"Toyota Corolla 2016-2021", vendor:"MecaShop Sénégal", condition:"Bon état", description:"Moteur d'origine Toyota, faible kilométrage, vérifié et prêt à monter. Fourniture de joints inclus.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Dodge+Moteur"
  ]},
  { brand:"Fiat", name:"Moteur Fiat Corolla", price:"1 200 000 FCFA", compatibility:"Toyota Corolla 2016-2021", vendor:"MecaShop Sénégal", condition:"Bon état", description:"Moteur d'origine Toyota, faible kilométrage, vérifié et prêt à monter. Fourniture de joints inclus.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Fiat+Moteur"
  ]},
  { brand:"Fiat", name:"Filtre à huile Fiat Punto", price:"12 000 FCFA", compatibility:"Fiat Punto 2007-2012", vendor:"ItaliaAuto", condition:"Neuf", description:"Filtre à huile d'origine, excellente rétention des impuretés.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Fiat+Filtre"
  ]},
  { brand:"Ford", name:"Moteur Ford Corolla", price:"1 200 000 FCFA", compatibility:"Toyota Corolla 2016-2021", vendor:"MecaShop Sénégal", condition:"Bon état", description:"Moteur d'origine Toyota, faible kilométrage, vérifié et prêt à monter. Fourniture de joints inclus.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Ford+Moteur"
  ]},
  { brand:"Ferrari", name:"Phare Avant Ferrari 308", price:"100 000 FCFA", compatibility:"Peugeot 308 2015-2020", vendor:"Pièces Express", condition:"Neuf", description:"Phare avant avec lentille claire et optique précise pour un éclairage uniforme.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Ferrari+Phare"
  ]},
   { brand:"Honda", name:"Batterie Honda 12V", price:"45 000 FCFA", compatibility:"Honda Civic, Accord", vendor:"AsiaMotors", condition:"Neuf", description:"Batterie longue durée, démarre à froid amélioré, garantie 12 mois.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Honda+Batterie"
  ]},
   { brand:"Hyundai", name:"Phare Avant Hyundai 308", price:"100 000 FCFA", compatibility:"Peugeot 308 2015-2020", vendor:"Pièces Express", condition:"Neuf", description:"Phare avant avec lentille claire et optique précise pour un éclairage uniforme.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Hyundai+Phare"
  ]},
   { brand:"Jaguar", name:"Phare Avant Jaguar 308", price:"100 000 FCFA", compatibility:"Peugeot 308 2015-2020", vendor:"Pièces Express", condition:"Neuf", description:"Phare avant avec lentille claire et optique précise pour un éclairage uniforme.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Jaguar+Phare"
  ]},
   { brand:"Jeep", name:"Boîte de vitesse Jeep", price:"750 000 FCFA", compatibility:"Nissan Qashqai 2014-2019", vendor:"Auto Services SN", condition:"Occasion", description:"Boîte manuelle 6 vitesses, entièrement testée et prête à être installée.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Jeep+Boite"
  ]},
   { brand:"Kia", name:"Boîte de vitesse Kia", price:"750 000 FCFA", compatibility:"Nissan Qashqai 2014-2019", vendor:"Auto Services SN", condition:"Occasion", description:"Boîte manuelle 6 vitesses, entièrement testée et prête à être installée.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Kia+Boite"
  ]},
   { brand:"Land-Rover", name:"Boîte de vitesse Land-Rover", price:"750 000 FCFA", compatibility:"Nissan Qashqai 2014-2019", vendor:"Auto Services SN", condition:"Occasion", description:"Boîte manuelle 6 vitesses, entièrement testée et prête à être installée.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Land-Rover+Boite"
  ]},
   { brand:"Lexus", name:"Boîte de vitesse Lexus", price:"750 000 FCFA", compatibility:"Nissan Qashqai 2014-2019", vendor:"Auto Services SN", condition:"Occasion", description:"Boîte manuelle 6 vitesses, entièrement testée et prête à être installée.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Lexus+Boite"
  ]},
   { brand:"Lamborghini", name:"Boîte de vitesse Lamborghini", price:"750 000 FCFA", compatibility:"Nissan Qashqai 2014-2019", vendor:"Auto Services SN", condition:"Occasion", description:"Boîte manuelle 6 vitesses, entièrement testée et prête à être installée.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Lamborghini+Boite"
  ]},
   { brand:"Mercedes", name:"Boîte de vitesse Mercedes", price:"750 000 FCFA", compatibility:"Nissan Qashqai 2014-2019", vendor:"Auto Services SN", condition:"Occasion", description:"Boîte manuelle 6 vitesses, entièrement testée et prête à être installée.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Mercedes+Boite"
  ]},
  { brand:"Mercedes", name:"Phare Mercedes C200", price:"180 000 FCFA", compatibility:"Mercedes C-Class 2013-2018", vendor:"BenzParts", condition:"Neuf", description:"Phare LED premium, finition OEM, résistant aux vibrations.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Mercedes+Phare"
  ]},
   { brand:"Mazda", name:"Boîte de vitesse Mazda", price:"750 000 FCFA", compatibility:"Nissan Qashqai 2014-2019", vendor:"Auto Services SN", condition:"Occasion", description:"Boîte manuelle 6 vitesses, entièrement testée et prête à être installée.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Mazda+Boite"
  ]},
   { brand:"Mitsubishi", name:"Boîte de vitesse Mitsubishi", price:"750 000 FCFA", compatibility:"Nissan Qashqai 2014-2019", vendor:"Auto Services SN", condition:"Occasion", description:"Boîte manuelle 6 vitesses, entièrement testée et prête à être installée.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Mitsubishi+Boite"
  ]},
  { brand:"Nissan", name:"Boîte de vitesse Nissan Qashqai", price:"750 000 FCFA", compatibility:"Nissan Qashqai 2014-2019", vendor:"Auto Services SN", condition:"Occasion", description:"Boîte manuelle 6 vitesses, entièrement testée et prête à être installée.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Nissan+Boite"
  ]},
  { brand:"Opel", name:"Amortisseur Opel XC60", price:"220 000 FCFA", compatibility:"Volvo XC60 2014-2020", vendor:"NordParts", condition:"Occasion", description:"Amortisseur avec ressorts inclus, contrôle qualité et équilibrage.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Opel+Amortisseur"
  ]},
    { brand:"Peugeot", name:"Amortisseur Peugeot XC60", price:"220 000 FCFA", compatibility:"Volvo XC60 2014-2020", vendor:"NordParts", condition:"Occasion", description:"Amortisseur avec ressorts inclus, contrôle qualité et équilibrage.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Peugeot+Amortisseur"
  ]},
    { brand:"Porsche", name:"Amortisseur Porsche XC60", price:"220 000 FCFA", compatibility:"Volvo XC60 2014-2020", vendor:"NordParts", condition:"Occasion", description:"Amortisseur avec ressorts inclus, contrôle qualité et équilibrage.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Porsche+Amortisseur"
  ]},
    { brand:"Renault", name:"Amortisseur Renault XC60", price:"220 000 FCFA", compatibility:"Volvo XC60 2014-2020", vendor:"NordParts", condition:"Occasion", description:"Amortisseur avec ressorts inclus, contrôle qualité et équilibrage.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Renault+Amortisseur"
  ]},
    { brand:"Rolls Royce", name:"Amortisseur Rolls Royce XC60", price:"220 000 FCFA", compatibility:"Volvo XC60 2014-2020", vendor:"NordParts", condition:"Occasion", description:"Amortisseur avec ressorts inclus, contrôle qualité et équilibrage.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Rolls Royce+Amortisseur"
  ]},
    { brand:"Suzuki", name:"Amortisseur Suzuki XC60", price:"220 000 FCFA", compatibility:"Volvo XC60 2014-2020", vendor:"NordParts", condition:"Occasion", description:"Amortisseur avec ressorts inclus, contrôle qualité et équilibrage.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Suzuki+Amortisseur"
  ]},
      { brand:"Subaru", name:"Amortisseur Subaru XC60", price:"220 000 FCFA", compatibility:"Volvo XC60 2014-2020", vendor:"NordParts", condition:"Occasion", description:"Amortisseur avec ressorts inclus, contrôle qualité et équilibrage.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Subaru+Amortisseur"
  ]},
      { brand:"Toyota", name:"Amortisseur Toyota XC60", price:"220 000 FCFA", compatibility:"Volvo XC60 2014-2020", vendor:"NordParts", condition:"Occasion", description:"Amortisseur avec ressorts inclus, contrôle qualité et équilibrage.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Toyota+Amortisseur"
  ]},
      { brand:"Volkswagen", name:"Amortisseur Volkswagen XC60", price:"220 000 FCFA", compatibility:"Volvo XC60 2014-2020", vendor:"NordParts", condition:"Occasion", description:"Amortisseur avec ressorts inclus, contrôle qualité et équilibrage.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Volkswagen+Amortisseur"
  ]},
      { brand:"Wiesmann", name:"Amortisseur Wiesmann XC60", price:"220 000 FCFA", compatibility:"Volvo XC60 2014-2020", vendor:"NordParts", condition:"Occasion", description:"Amortisseur avec ressorts inclus, contrôle qualité et équilibrage.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Wiesmann+Amortisseur"
  ]},
      { brand:"Zeppelin", name:"Amortisseur Zeppelin XC60", price:"220 000 FCFA", compatibility:"Volvo XC60 2014-2020", vendor:"NordParts", condition:"Occasion", description:"Amortisseur avec ressorts inclus, contrôle qualité et équilibrage.", images:[
    "https://dummyimage.com/1200x800/1e5ebd/ffffff&text=Zeppelin+Amortisseur"
  ]},
];
/* ----------------------
   DOM references
   ---------------------- */
const lettersEl = document.querySelector('.letters');
const brandsGrid = document.getElementById('brandsGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const brandBanner = document.getElementById('brandBanner');
const brandsWrapper = document.getElementById('brandsWrapper');
const productWrapper = document.getElementById('productWrapper');
const productDetailArea = document.getElementById('productDetailArea');
/* ----------------------
   Render letters A-Z (only those present in brandsData)
   ---------------------- */
const allLetters = Object.keys(brandsData).sort();
allLetters.forEach((L, idx) => {
  const btn = document.createElement('button');
  btn.className = 'letter-btn';
  btn.textContent = L;
  btn.title = `Afficher les marques commençant par ${L}`;
  btn.addEventListener('click', () => {
    selectLetter(L, btn);
  });
  lettersEl.appendChild(btn);
});
/* --- Default: select first letter --- */
if(allLetters.length) {
  lettersEl.querySelector('.letter-btn').classList.add('active');
  renderBrandsForLetter(allLetters[0]);
}
/* ----------------------
   selectLetter: highlight and render brands
   ---------------------- */
function selectLetter(letter, btn){
  document.querySelectorAll('.letter-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderBrandsForLetter(letter);
}
/* ----------------------
   renderBrandsForLetter
   ---------------------- */
function renderBrandsForLetter(letter){
  // switch view back to brands list
  productWrapper.style.display = 'none';
  brandsWrapper.style.display = '';
  brandsGrid.innerHTML = '';
  const list = brandsData[letter] || [];
  if(list.length === 0){
    brandsGrid.innerHTML = `<div class="notice">Aucune marque pour la lettre ${letter}</div>`;
    return;
  }
  list.forEach(brand => {
    const brandCard = document.createElement('div');
    brandCard.className = 'brand-card';
    // placeholder image: first letter in circle colorized
    const imgUrl = `https://dummyimage.com/120x120/1e5ebd/ffffff&text=${encodeURIComponent(brand.charAt(0))}`;
    brandCard.innerHTML = `<img src="${imgUrl}" alt="${brand} logo"><p>${brand}</p>`;
    brandCard.addEventListener('click', () => showProductByBrand(brand));
    brandsGrid.appendChild(brandCard);
    // small fade-in
    brandCard.animate([{opacity:0, transform:'translateY(6px)'},{opacity:1, transform:'none'}],{duration:220, fill:'both', easing:'ease-out'});
  });
}
/* ----------------------
   Search
   ---------------------- */
//searchBtn.addEventListener('click', runSearch);
//searchInput.addEventListener('keyup', function(e){
  //if(e.key === 'Enter') runSearch();
//});
function runSearch(){
  const q = searchInput.value.trim().toLowerCase();
  if(!q){
    // if empty, show letter A default
    const active = document.querySelector('.letter-btn.active');
    if(active) active.click();
    return;
  }
  // flatten brands and find matches
  const matches = Object.values(brandsData).flat().filter(b => b.toLowerCase().includes(q));
  brandsWrapper.style.display = '';
  productWrapper.style.display = 'none';
  brandsGrid.innerHTML = '';
  if(matches.length === 0){
    brandsGrid.innerHTML = `<div class="notice">Aucune marque trouvée pour "${q}"</div>`;
    return;
  }
  matches.forEach(brand => {
    const div = document.createElement('div');
    div.className = 'brand-card';
    const imgUrl = `https://dummyimage.com/120x120/1e5ebd/ffffff&text=${encodeURIComponent(brand.charAt(0))}`;
    div.innerHTML = `<img src="${imgUrl}" alt="${brand} logo"><p>${brand}</p>`;
    div.addEventListener('click', () => showProductByBrand(brand));
    brandsGrid.appendChild(div);
  });
}
/* ----------------------
   showProductByBrand: display the product detail for the given brand
   - if multiple products per brand exist, it picks the first match
   ---------------------- */
function showProductByBrand(brand){
  // find product object
  const product = products.find(p => p.brand.toLowerCase() === brand.toLowerCase());
  // show banner + product or notice
  brandsWrapper.style.display = 'none';
  productWrapper.style.display = '';
  const banner = document.getElementById('brandBanner');
  if(product){
    banner.style.display = 'flex';
    banner.innerHTML = `<div class="title">Marque : ${brand} — ${product.name}</div>`;
    renderProductDetail(product);
  } else {
    banner.style.display = 'flex';
    banner.innerHTML = `<div class="title">Marque : ${brand} — Aucun produit disponible</div>`;
    productDetailArea.innerHTML = `<div class="notice">Aucun produit référencé pour la marque <strong>${brand}</strong> pour l'instant.</div>`;
  }
  // smooth scroll to productWrapper
  setTimeout(()=> {
    productWrapper.scrollIntoView({behavior:'smooth', block:'start'});
  },100);
}
/* ----------------------
   renderProductDetail: builds product HTML into productDetailArea
   ---------------------- */
function renderProductDetail(product){
  const thumbsHtml = product.images.map((src, i) => `<img src="${src}" data-index="${i}" ${i===0? 'class="active"':''} alt="${product.name} vignette"> `).join('');
  productDetailArea.innerHTML = `
    <div class="product-detail" role="region" aria-label="Fiche produit">
      <div class="gallery">
        <img class="main-img" src="${product.images[0]}" alt="${product.name}">
        <div class="thumbs">${thumbsHtml}</div>
      </div>
      <div class="detail-info">
        <h1 class="product-name">${product.name}</h1>
        <div class="price">${product.price}</div>
        <div class="meta"><strong>Compatibilité :</strong>${product.compatibility}</div> 
        <div class="metaVendor"><strong>Vendeur :</strong>${product.vendor}</div>
        <div class="state"> &nbsp; • &nbsp; <strong>État :</strong>${product.condition}</div>
        <div class="desc">${product.description}</div>
        <div class="actions">
          <button class="btn-outline" id="backBtn">Retour aux marques</button>
        </div>
      </div>
    </div>
  `;

  // ✅ Attacher l’événement après génération du DOM
  const addBtn = productDetailArea.querySelector('#addCartBtn');
  addBtn.addEventListener('click', () => {
    // Création explicite de l'objet produit
    const productData = {
      brand: product.brand,
      name: product.name,
      price: product.price,
      compatibility: product.compatibility,
      vendor: product.vendor,
      condition: product.condition,
      description: product.description,
      image: product.images[0],
    };

    

    // Sauvegarde dans localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(productData);
    localStorage.setItem('cart', JSON.stringify(cart));

    // Compteur du panier
    addToCart();

    // Feedback visuel
    addBtn.textContent = "Ajouté ✅";
    setTimeout(() => (addBtn.textContent = "Ajouter au panier"), 1500);
  });

  // add listeners for thumbs
  const mainImg = productDetailArea.querySelector('.main-img');
  productDetailArea.querySelectorAll('.thumbs img').forEach(img => {
    img.addEventListener('click', (e) => {
      productDetailArea.querySelectorAll('.thumbs img').forEach(t=>t.classList.remove('active'));
      img.classList.add('active');
      mainImg.src = img.src;
    });
  });


  // back to brands
  document.getElementById('backBtn').addEventListener('click', ()=> {
    productWrapper.style.display = 'none';
    brandsWrapper.style.display = '';
    // return focus to brands grid for accessibility
    brandsGrid.querySelector('.brand-card')?.focus();
  });
  // small entrance animation (already via CSS)
}
/* ===========================
   Accessibility niceties:
   - allow keyboard selection of letters
   - allow keyboard on brand cards
   =========================== */
lettersEl.addEventListener('keydown', (e) => {
  if(e.key === 'ArrowDown' || e.key === 'ArrowRight'){
    e.preventDefault();
    const next = document.activeElement.nextElementSibling;
    if(next) next.focus();
  }
  if(e.key === 'ArrowUp' || e.key === 'ArrowLeft'){
    e.preventDefault();
    const prev = document.activeElement.previousElementSibling;
    if(prev) prev.focus();
  }
});
brandsGrid.addEventListener('keydown', (e) => {
  if(e.key === 'Enter' && document.activeElement.classList.contains('brand-card')){
    document.activeElement.click();
  }
});
