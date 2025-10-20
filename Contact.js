    // Hamburger toggle (socle fourni)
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
    // document.getElementById('simulate').addEventListener('click', addToCart);

    (function(){
      // FAVORIS (cœur) : toggle visuel puis navigation
      const favBtn = document.querySelector('.favorite-btn');
      if(favBtn){
        // Accessible via keyboard : Enter / Space
        favBtn.addEventListener('click', function(evt){
          evt.preventDefault();
          // toggle local visual state
          favBtn.classList.toggle('fav-active');
          // small timeout so the user sees the toggle (150ms) then navigate
          // NOTE: tu peux supprimer le setTimeout si tu préfères navigation instantanée
          setTimeout(() => {
            // navigation vers la page favoris (peut changer vers /favorites.html)
            const href = favBtn.getAttribute('href') || '/favorites.html';
            window.location.href = href;
          }, 150);
        });
        favBtn.addEventListener('keydown', function(e){
          if(e.key === 'Enter' || e.key === ' '){
            e.preventDefault();
            favBtn.click();
          }
        });
      }
      // EMAIL LINK : construction (ouvre composer Gmail si utilisateur sur Gmail)
      // CHANGE ici l'adresse si besoin
      const contactEmail = 'contact@ksy-auto-market.com';
      const emailLinkEl = document.getElementById('email-link');
      if(emailLinkEl){
        const subject = encodeURIComponent('Demande - KSY Auto Market');
        const body = encodeURIComponent('Bonjour,%0D%0A%0D%0AJe souhaite obtenir des informations sur...');
        // URL pour ouvrir Gmail directement. On utilise mail.google.com pour une bonne UX sur web.
        const gmailUrl = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(contactEmail) + '&su=' + subject + '&body=' + body;
        // fallback mailto
        const mailtoUrl = 'mailto:' + encodeURIComponent(contactEmail) + '?subject=' + subject + '&body=' + body;
        // Si l'utilisateur a accès à Gmail dans le navigateur, gmailUrl fonctionnera. On place gmailUrl comme href.
        // Le JS renseigne l'attribut href ; tu peux remplacer par mailto: si tu préfères.
        emailLinkEl.setAttribute('href', gmailUrl);
        emailLinkEl.setAttribute('target', '_blank');
        emailLinkEl.setAttribute('rel', 'noopener noreferrer');
        emailLinkEl.textContent = contactEmail;
      }
      // COPY ADDRESS
      const copyBtn = document.getElementById('copy-address');
      if(copyBtn){
        copyBtn.addEventListener('click', function(){
          const addressText = 'KSY Auto-Market, Route des Almadies, Zone Commerciale, Dakar, Sénégal';
          // navigator.clipboard peut échouer sur HTTP non sécurisé
          if(navigator.clipboard && navigator.clipboard.writeText){
            navigator.clipboard.writeText(addressText).then(() => {
              copyBtn.textContent = 'Adresse copiée ✓';
              setTimeout(()=> copyBtn.textContent = 'Copier l\'adresse', 1600);
            }).catch(()=> {
              // fallback
              alert('Impossible de copier automatiquement. Adresse :\\n' + addressText);
            });
          } else {
            // fallback
            prompt('Copiez l\'adresse ci-dessous :', addressText);
          }
        });
      }
      // petites animations d'entrée (déclenchées au chargement)
      window.addEventListener('load', () => {
        document.querySelectorAll('.illustration-card').forEach((el, i) => {
          // légère entrée décalée
          el.style.transform = 'translateY(8px)';
          el.style.opacity = '0';
          setTimeout(() => {
            el.style.transition = 'transform .6s cubic-bezier(.2,.9,.2,1), opacity .6s';
            el.style.transform = 'translateY(0)';
            el.style.opacity = '1';
          }, 80 * i);
        });
      });
    })();

    