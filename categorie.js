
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

  

function toggleCategory(header){
      const content = header.nextElementSibling;
      const arrow = header.querySelector(".arrow");
      content.classList.toggle("open");
      arrow.classList.toggle("open");
    }

     // ======= UTILITAIRES =======
    const toastRoot = document.getElementById('toast-root');
    function showToast(msg, ms = 2600){
      const t = document.createElement('div');
      t.className = 'toast';
      t.textContent = msg;
      toastRoot.appendChild(t);
      setTimeout(() => t.style.opacity = '0.95', 10);
      setTimeout(()=>{ t.remove(); }, ms);
    }

    // Parse price like "3 500 FCFA" -> number 3500
    function parsePrice(text){
      if(!text) return 0;
      const digits = text.replace(/[^0-9]/g,'' );
      return Number(digits) || 0;
    }

    // Format number to '3 500 FCFA'
    function formatCFA(n){
      return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' FCFA';
    }

        // ======= CONNEXION ENTRE PAGE PRODUIT ET PANIER (LocalStorage) =======
    document.addEventListener('DOMContentLoaded', () =>  {
      const addButtons = document.querySelectorAll('.add-btn');
      const badge = document.getElementById('cart-badge');
      let cart = JSON.parse(localStorage.getItem('cart')) || [];

      function updateBadge(count){
        badge.textContent = count;
        // pulse animation
        badge.animate([{ transform:'scale(1)' },{ transform:'scale(1.15)' },{ transform:'scale(1)' }], { duration:220, easing:'ease-out' });
      }

      function saveCart(){
        localStorage.setItem('cart', JSON.stringify(cart));
        updateBadge(cart.reduce((s,i)=>s+i.qty,0));
      }

      
      // If same product (by name+vendor) exists, increment quantity
      function addProduct(obj){
        const existing = cart.find(i => i.name === obj.name && i.vendor === obj.vendor);
        if(existing){ existing.qty += obj.qty; existing.price = obj.price; }
        else cart.push(obj);
        saveCart();
        //renderCart();
        showToast('Produit ajouté au panier');
      }

      addButtons.forEach(btn => btn.addEventListener('click', (e)=>{
        const card = e.target.closest('.product-card');
        if(!card) return;
        const obj = {
          name: card.querySelector('.product-name')?.textContent.trim() || 'Produit inconnu',
          price: parsePrice(card.querySelector('.price')?.textContent || '0'),
          priceLabel: card.querySelector('.price')?.textContent || '0 FCFA',
          description: card.querySelector('.product-description')?.textContent.trim() || '',
          vendor: card.querySelector('.product-vendor')?.textContent.replace(/^Vendeur\s*:\s*/i,'')?.trim() || '',
          state: card.querySelector('.product-state')?.textContent.replace(/^État\s*:\s*/i,'')?.trim() || '',
          img: card.querySelector('img')?.src || '',
          qty: 1,
          addedAt: new Date().toISOString()
        };
        addProduct(obj);
      }));
       });