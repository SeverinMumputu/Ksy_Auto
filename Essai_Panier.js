 /* =========== SCRIPT PANIER & ETAPES =========== */
    (function(){
      if(window._ksy_cart_init) return; window._ksy_cart_init = true;

      // Helpers
      const CART_KEY = 'cart';
      const STEP_KEY = 'ksy_checkout_step';
      const SHIPPING_KEY = 'ksy_shipping';
      const PAYMENT_KEY = 'ksy_payment';

      function showToast(text, ms=2400){
        const root = document.getElementById('toast-root');
        const el = document.createElement('div'); el.className='toast'; el.textContent = text;
        root.appendChild(el);
        setTimeout(()=> el.remove(), ms);
      }

      function formatCFA(n){ return new Intl.NumberFormat('fr-FR').format(n) + ' CFA'; }

      // Read cart from localStorage
      function readCart(){ try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch(e){ return []; } }
      function writeCart(cart){ localStorage.setItem(CART_KEY, JSON.stringify(cart)); }

      // update header badge and quick summary
      function updateHeaderBadge(){ const cart = readCart(); const count = cart.reduce((s,i)=> s + (i.qty||1),0); const badge = document.getElementById('cart-badge'); if(badge) badge.textContent = count; const quick = document.getElementById('quick-count'); if(quick) quick.textContent = count; }

      function calcTotals(){ const cart = readCart(); const sub = cart.reduce((s,i)=> s + ((i.price||0) * (i.qty||1)),0); const shipping = Number(localStorage.getItem('selected_shipping_fee')||0); const total = sub + shipping; return {sub, shipping, total}; }

      // Render cart items
      function renderCart(){ const wrapper = document.getElementById('cart-items-wrapper'); wrapper.innerHTML=''; const cart = readCart(); if(!cart || cart.length === 0){ wrapper.innerHTML = <div class="empty-cart card"><svg viewBox="0 0 24 24"><path d="M7 4h10l-1.2 6H8.2L7 4z" fill="#e6eefc"/></svg><h3>Votre panier est vide</h3><p class="small muted">Ajoutez des pièces depuis la page produit. Les articles resteront ici.</p></div>; document.getElementById('sub-total').textContent = formatCFA(0); document.getElementById('grand-total').textContent = formatCFA(0); document.getElementById('shipping-fee').textContent = formatCFA(0); document.getElementById('quick-sub').textContent = formatCFA(0); document.getElementById('quick-delivery').textContent = '—'; return; }

        const list = document.createElement('div'); list.className='cart-items';
        cart.forEach((item, idx)=>{
          const it = document.createElement('div'); it.className='cart-item card';
          it.innerHTML = `
            <div class="thumb"><img src="${item.image||'data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 64 64\'><rect width=\'100%\' height=\'100%\' fill=\'%23eef2ff\'/></svg>'}" alt="${escapeHtml(item.name)}"/></div>
            <div class="meta">
              <h4>${escapeHtml(item.name)}</h4>
              <p class="muted">Vendeur: ${escapeHtml(item.seller||'KSY Auto')}</p>
              <p class="small">Etat: ${escapeHtml(item.condition||'Neuf')} · Livraison: <strong>${escapeHtml(item.delivery||'24–28 octobre')}</strong></p>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px">
              <div class="price">${formatCFA(item.price)}</div>
              <div class="qty-control" data-idx="${idx}">
                <button class="qty-btn" data-action="decr">−</button>
                <div class="qty-value">${item.qty||1}</div>
                <button class="qty-btn" data-action="incr">+</button>
              </div>
              <button class="btn btn-ghost" data-action="remove" data-idx="${idx}">Supprimer</button>
            </div>
          `;
          list.appendChild(it);
        });
        wrapper.appendChild(list);

        // update totals
        const totals = calcTotals(); document.getElementById('sub-total').textContent = formatCFA(totals.sub); document.getElementById('shipping-fee').textContent = formatCFA(totals.shipping); document.getElementById('grand-total').textContent = formatCFA(totals.total); document.getElementById('quick-sub').textContent = formatCFA(totals.sub);
        const chosen = localStorage.getItem('selected_shipping_name') || '—'; document.getElementById('quick-delivery').textContent = chosen + (chosen==='—' ? '' : ' · ' + (localStorage.getItem('selected_shipping_duration')||''));
      }

      // Escape helper
      function escapeHtml(s){ if(!s) return ''; return (''+s).replace(/[&"'<>]/g, c=>({'&':'&amp;','"':'&quot;','\'':'&#39;','<':'&lt;','>':'&gt;'})[c]); }

      // Quantity change
      document.addEventListener('click', function(e){
        const btn = e.target.closest('[data-action]'); if(!btn) return;
        const action = btn.getAttribute('data-action');
        if(action === 'remove'){
          const idx = Number(btn.getAttribute('data-idx'));
          let cart = readCart(); cart.splice(idx,1); writeCart(cart); renderCart(); updateHeaderBadge(); showToast('Produit supprimé'); return;
        }
        const qtyCtrl = e.target.closest('.qty-control'); if(qtyCtrl){ const idx = Number(qtyCtrl.getAttribute('data-idx')); let cart = readCart(); const item = cart[idx]; if(!item) return; if(e.target.getAttribute('data-action')==='incr'){ item.qty = (item.qty||1)+1; } else { item.qty = Math.max(1, (item.qty||1)-1); } cart[idx]=item; writeCart(cart); renderCart(); updateHeaderBadge(); return; }
      });

      // Clear cart
      document.getElementById('clear-cart').addEventListener('click', function(){ localStorage.removeItem(CART_KEY); renderCart(); updateHeaderBadge(); showToast('Panier vidé'); });

      // Proceed to shipping
      function goToStep(n){ document.querySelectorAll('.step').forEach(s=> s.style.display='none'); const s = document.querySelector('#step-'+n); if(s) s.style.display='block'; document.querySelectorAll('.progress-step').forEach(p=> p.classList.toggle('active', Number(p.getAttribute('data-step'))===n)); localStorage.setItem(STEP_KEY, String(n)); }

      document.getElementById('to-shipping').addEventListener('click', function(){ const cart = readCart(); if(!cart || cart.length===0){ showToast('Votre panier est vide'); return; } goToStep(2); });
      document.getElementById('back-to-cart').addEventListener('click', ()=> goToStep(1));

      // Shipping form interactions
      document.getElementById('client-type').addEventListener('change', function(){ const v=this.value; document.getElementById('company-fields').style.display = (v==='societe') ? 'block' : 'none'; });

      // delivery selection
      document.querySelectorAll('.delivery-card').forEach(dc=> dc.addEventListener('click', function(){ document.querySelectorAll('.delivery-card').forEach(x=> x.classList.remove('selected')); this.classList.add('selected'); const fee = Number(this.getAttribute('data-fee')||0); const name = this.textContent.trim(); localStorage.setItem('selected_shipping_fee', fee); localStorage.setItem('selected_shipping_name', name); localStorage.setItem('selected_shipping_duration', this.getAttribute('data-duration')||''); document.getElementById('to-payment').disabled = false; document.getElementById('chosen-address').textContent = name + ' · ' + formatCFA(fee); const totals = calcTotals(); document.getElementById('shipping-fee').textContent = formatCFA(totals.shipping); document.getElementById('grand-total').textContent = formatCFA(totals.total); }));

      // Validate shipping form and continue
      document.getElementById('confirm-shipping').addEventListener('click', function(){ const f = document.getElementById('shipping-form'); const email = document.getElementById('email').value.trim(); const emailc = document.getElementById('email-confirm').value.trim(); if(!f.checkValidity()){ showToast('Veuillez compléter tous les champs requis'); return; } if(email !== emailc){ showToast('Les emails ne correspondent pas'); return; } // save shipping
        const data = {prenom:document.getElementById('prenom').value.trim(), nom:document.getElementById('nom').value.trim(), phone:document.getElementById('phone').value.trim(), email, commune:document.getElementById('commune').value, address:document.getElementById('address').value.trim(), clientType:document.getElementById('client-type').value, companyName:document.getElementById('company-name').value.trim(), siret:document.getElementById('siret').value.trim(), tva:document.getElementById('tva').value.trim()}; localStorage.setItem(SHIPPING_KEY, JSON.stringify(data)); goToStep(3); showToast('Infos de livraison enregistrées'); });

      document.getElementById('back-to-shipping').addEventListener('click', ()=> goToStep(2));

      // Payment selection
      document.querySelectorAll('.payment-card').forEach(pc=> pc.addEventListener('click', function(){ document.querySelectorAll('.payment-card').forEach(x=> x.classList.remove('selected')); this.classList.add('selected'); localStorage.setItem(PAYMENT_KEY, this.getAttribute('data-pay')); document.getElementById('to-confirm').disabled = false; }));

      document.getElementById('to-confirm').addEventListener('click', function(){ goToStep(4); renderConfirm(); });
      document.getElementById('back-to-payment').addEventListener('click', ()=> goToStep(3));

      // Render confirmation
      function renderConfirm(){ const list = document.getElementById('confirm-list'); list.innerHTML=''; const cart = readCart(); const ship = JSON.parse(localStorage.getItem(SHIPPING_KEY)||'{}'); const payment = localStorage.getItem(PAYMENT_KEY) || '—'; const totals = calcTotals();
        const addr = document.createElement('div'); addr.innerHTML = <strong>Livraison:</strong> ${escapeHtml(ship.prenom||'')} ${escapeHtml(ship.nom||'')} — ${escapeHtml(ship.address||'')} (${escapeHtml(ship.phone||'')});
        list.appendChild(addr);
        const pay = document.createElement('div'); pay.innerHTML = <strong>Mode paiement:</strong> ${escapeHtml(payment)}; list.appendChild(pay);
        const prods = document.createElement('div'); prods.innerHTML = <strong>Produits:</strong> ${cart.map(i=> escapeHtml(i.name)+' x'+(i.qty||1)).join(', ')}; list.appendChild(prods);
        const costs = document.createElement('div'); costs.innerHTML = <strong>Coûts:</strong> 
        Produits ${formatCFA(totals.sub)}, Livraison ${formatCFA(totals.shipping)}, Total ${formatCFA(totals.total)}; list.appendChild(costs);
        // enable place order only when terms accepted
        document.getElementById('accept-terms').addEventListener('change', function(){ document.getElementById('place-order').disabled = !this.checked; });
      }

      // Place order (stub)
      document.getElementById('place-order').addEventListener('click', function(){ const payment = localStorage.getItem(PAYMENT_KEY); if(!payment) { showToast('Sélectionnez un moyen de paiement'); return; } // Here you would call payment API
        showToast('Commande enregistrée — redirection vers paiement...'); // simulate
        // Optionally clear cart after order
        localStorage.removeItem(CART_KEY); writeCart([]); updateHeaderBadge(); renderCart(); setTimeout(()=>{ localStorage.removeItem(STEP_KEY); goToStep(1); },1200);
      });

      // Quick checkout
      document.getElementById('checkout-quick').addEventListener('click', ()=> goToStep(2));

      // Support for add-to-cart buttons across the site
      document.addEventListener('click', function(e){ const f = e.target.closest('[data-add-to-cart], .add-panier'); if(!f) return; e.preventDefault(); // read dataset
        const id = f.getAttribute('data-id') || f.getAttribute('data-product-id') || Date.now(); const name = f.getAttribute('data-name') || f.getAttribute('data-title') || 'Produit'; const price = Number(f.getAttribute('data-price') || f.getAttribute('data-amount') || 0); const image = f.getAttribute('data-image') || '';
        let cart = readCart(); // if same id exists, increment
        const found = cart.find(i=> i.id == id);
        if(found){ found.qty = (found.qty||1) + 1; } else { cart.push({id, name, price, image, qty:1, seller:'KSY Auto', condition:'Neuf', delivery:'24–28 octobre'}); }
        writeCart(cart); updateHeaderBadge(); renderCart(); showToast('Produit ajouté au panier'); // animate badge
        const badge = document.getElementById('cart-badge'); if(badge && badge.animate) badge.animate([{transform:'scale(1)'},{transform:'scale(1.25)'},{transform:'scale(1)'}],{duration:300,easing:'ease-out'});
      });

      // initialize
      renderCart(); updateHeaderBadge(); const savedStep = Number(localStorage.getItem(STEP_KEY) || 1); goToStep(savedStep);

    })();