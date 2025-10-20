    // ===== HEADER SMALL JS (existing) =====
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');
    hamburger && hamburger.addEventListener('click', () => {
      const shown = navLinks.classList.toggle('show');
      hamburger.setAttribute('aria-expanded', shown ? 'true' : 'false');
    });
    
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

      const badge = document.getElementById('cart-badge');
      let cart = JSON.parse(localStorage.getItem('cart')) || [];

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

     function saveCart(){
        localStorage.setItem('cart', JSON.stringify(cart));
        updateBadge(cart.reduce((s,i)=>s+i.qty,0));
      }

         function updateBadge(count){
        badge.textContent = count;
        // pulse animation
        badge.animate([{ transform:'scale(1)' },{ transform:'scale(1.15)' },{ transform:'scale(1)' }], { duration:220, easing:'ease-out' });
      }

      // CART RENDER
      const cartContainer = document.getElementById('cart-container');
      const cartSummary = document.getElementById('cart-summary');

      function renderCart(){
        cart = JSON.parse(localStorage.getItem('cart')) || cart;
        if(!cart || cart.length === 0){
          cartContainer.innerHTML = '<div class="empty"><svg width="96" height="80" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 3h2l1.6 9.6A2 2 0 0 0 8.6 15h8.8a2 2 0 0 0 2-1.6L21 6H6" fill="#FFD24A"/></svg><div>Votre panier est vide</div><small class="muted">Ajoutez des produits depuis les pages.</small></div>';
          cartSummary.innerHTML = '';
          updateBadge(0);
          return;
        }

        cartContainer.innerHTML = '';
        cart.forEach((item, idx) =>{
          const div = document.createElement('div'); div.className='cart-item';
          div.innerHTML = `
            <img src="${item.img}" alt="${item.name}" />
            <div class="cart-info">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <strong>${item.name}</strong>
                <span class="muted">${formatCFA(item.price)}</span>
              </div>
              <div class="muted">${item.vendor} • ${item.state}</div>
              <div style="margin-top:8px;display:flex;align-items:center;gap:8px">
                <div class="qty-control">
                  <button class="qty-minus" data-idx="${idx}">−</button>
                  <span class="muted">${item.qty}</span>
                  <button class="qty-plus" data-idx="${idx}">+</button>
                </div>
                <button class="btn-ghost remove-btn" data-idx="${idx}">Supprimer</button>
              </div>
            </div>
          `;
          cartContainer.appendChild(div);
        });

        // summary
        const subtotal = cart.reduce((s,i)=>s + (i.price * i.qty), 0);
        const shipping = subtotal > 20000 ? 0 : 1200; // demo rule
        const service = Math.round(subtotal * 0.02);
        const total = subtotal + shipping + service;
        cartSummary.innerHTML =`Sous-total: ${formatCFA(subtotal)}<br>Frais livraison: ${formatCFA(shipping)}<br>Frais service: ${formatCFA(service)}
        <hr style="margin:8px 0">Total à payer: <strong>${formatCFA(total)}</strong>`;

        // attach handlers
        document.querySelectorAll('.qty-plus').forEach(b=>b.addEventListener('click', e=>{
          const i = Number(e.target.dataset.idx); cart[i].qty++; saveCart(); renderCart();
        }));
        document.querySelectorAll('.qty-minus').forEach(b=>b.addEventListener('click', e=>{
          const i = Number(e.target.dataset.idx); if(cart[i].qty>1) cart[i].qty--; else { cart.splice(i,1); }
          saveCart(); renderCart();
        }));
        document.querySelectorAll('.remove-btn').forEach(b=>b.addEventListener('click', e=>{
          const i = Number(e.target.dataset.idx); cart.splice(i,1); saveCart(); renderCart();
        }));

        updateBadge(cart.reduce((s,i)=>s+i.qty,0));
      }

      // Clear cart
      document.getElementById('clear-cart').addEventListener('click', ()=>{
        if(!confirm('Supprimer tous les produits du panier ?')) return;
        cart = []; saveCart(); renderCart();
      });

      // Continue to Checkout (step 1)
      document.getElementById('continue-btn').addEventListener('click', ()=> {
        if(!cart || cart.length===0){ showToast('Le panier est vide'); return; }
        openCheckout(0);
      });

      // initial render
      renderCart();

      // Expose renderCart for console debugging
     // window._ksy = { renderCart, addProduct };
   

    // ======= CHECKOUT MULTI-ETAPES (simplified) =======
    const checkout = document.getElementById('checkout');
    const checkoutContent = document.getElementById('checkout-content');
    const backStep = document.getElementById('back-step');
    const nextStep = document.getElementById('next-step');
    let currentStep = 0;

    function openCheckout(step=0){
      currentStep = step; document.querySelectorAll('.step').forEach(s=>s.classList.remove('active'));
      document.querySelector(`.step[data-step="${step}"]`).classList.add('active');
      checkout.style.display = 'block'; 
      renderCheckout();
      window.scrollTo({ top: document.getElementById('cart-section').offsetTop - 20, behavior:'smooth' });
    }

    backStep.addEventListener('click', ()=>{
      if(currentStep===0){ checkout.style.display='none'; return; }
      currentStep--; renderCheckout();
    });
    nextStep.addEventListener('click', ()=>{
      // basic validation example for step 0 -> require at least one item
      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      if(currentStep===0 && cart.length===0){ showToast('Panier vide'); return; }
      if(currentStep===1){
        // validate address fields (demo)
        const required = Array.from(document.querySelectorAll('#checkout-content [data-required]'));
        for(const el of required){ if(!el.value.trim()){ showToast('Veuillez compléter les champs requis'); return; } }
      }
      if(currentStep < 3) currentStep++; else { finalizeOrder(); }
      renderCheckout();
    });

    function renderCheckout(){
      document.querySelectorAll('.step').forEach(s=>s.classList.remove('active'));
      document.querySelector(`.step[data-step="${currentStep}"]`).classList.add('active');
      // Render content per step
      if(currentStep===0){
        checkoutContent.innerHTML = '<h3>Récapitulatif du panier</h3>' + document.getElementById('cart-container').innerHTML;
      } else if(currentStep===1){
        // adresse & personne
        const saved = JSON.parse(localStorage.getItem('checkout_info') || '{}');
        checkoutContent.innerHTML = `
          <form id="shipping-form">
            <label>Prénom*<br><input data-required name="first" value="${saved.first||''}" /></label><br>
            <label>Nom*<br><input data-required name="last" value="${saved.last||''}" /></label><br>
            <label>Téléphone*<br><input data-required name="phone" value="${saved.phone||''}" /></label><br>
            <label>Email*<br><input data-required name="email" value="${saved.email||''}" /></label><br>
            <label>Confirmer Email*<br><input data-required name="email2" value="${saved.email2||''}" /></label><br>
            <label>Commune<br><select name="commune"><option>Commune de Dakar</option><option>Guédiawaye</option></select></label><br>
            <label>Adresse complète*<br><input data-required name="address" value="${saved.address||''}" /></label>
          </form>  `;
      } else if(currentStep===2){
        checkoutContent.innerHTML = `
          <h3>Sélection du paiement</h3>
          <div style="display:flex;gap:8px">
            <label style="display:block;font-weight: bold;padding:8px;border:1px solid #e6e9f2;border-radius:8px"><input type="radio" name="pay" value="om" checked> Orange Money</label>
            <label style="display:block;font-weight: bold;padding:8px;border:1px solid #e6e9f2;border-radius:8px;"><input type="radio" name="pay" value="wave">Wave</label>
            <label style="display:block;font-weight: bold;padding:8px;border:1px solid #e6e9f2;border-radius:8px"><input type="radio" name="pay" value="card"> Carte bancaire</label>
            <label style="display:block;font-weight: bold;padding:8px;border:1px solid #e6e9f2;border-radius:8px"><input type="radio" name="pay" value="cod"> Paiement sur place</label>
          </div>
        `;
      } else if(currentStep===3){
        // confirmation
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        const subtotal = cart.reduce((s,i)=>s + (i.price * i.qty), 0);
        const shipping = subtotal > 20000 ? 0 : 1200;
        const service = Math.round(subtotal * 0.02);
        const total = subtotal + shipping + service;
        const pay = (document.querySelector('#checkout-content input[name="pay"]:checked')?.value) || 'om';
        checkoutContent.innerHTML = `
          <h3>Confirmation</h3>
          <p>Total à payer : <strong>${formatCFA(total)}</strong></p>
          <label style="display:block;margin-top:8px"><input type="checkbox" id="accept-terms"> J'accepte les règles d'achat-vente et la politique de confidentialité.</label>
        `;
      }
    }

    function finalizeOrder(){
      const accepted = document.getElementById('accept-terms')?.checked;
      if(!accepted){ showToast('Vous devez accepter les règles pour continuer'); return; }
      // In a real app: trigger API call to payment provider here (Orange Money, Wave, etc.)
      // Demo: clear cart and show success
      localStorage.removeItem('cart');
      showToast('Commande passée avec succès — merci !');
      document.getElementById('cart-section').scrollIntoView({behavior:'smooth'});
      // reset
      document.getElementById('checkout').style.display='none';
      setTimeout(()=> location.reload(), 900);
    }

    // small helper to format CFA in checkout functions
    function formatCFA(n){ return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,' ') + ' FCFA'; }