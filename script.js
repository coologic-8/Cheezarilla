document.addEventListener("DOMContentLoaded", () => {
        const observerOptions = {
          threshold: 0.1,
          rootMargin: "0px 0px -50px 0px",
        };

        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        }, observerOptions);

        const fadeElements = document.querySelectorAll(".fade-in");
        fadeElements.forEach((el) => observer.observe(el));

        // --- DYNAMIC MENU RENDER START ---
        const catContainer = document.getElementById('dynamic-categories-container');
        if (catContainer) {
          const STORAGE_KEY = 'cheezarilla_menu_v4';
          const defaultItems = [
  { id: 'm1', emoji: '🍟', name: 'SUPREME NACHOS', price: 499, status: 'Active' },
  { id: 'm2', emoji: '🍟', name: 'GOLDEN NUGGETS', price: 449, status: 'Active' },
  { id: 'm3', emoji: '🍟', name: 'ARABIAN NUGGETS', price: 599, status: 'Active' },
  { id: 'm4', emoji: '🍟', name: 'CHICKEN TEMPURA', price: 499, status: 'Active' },
  { id: 'm5', emoji: '🍟', name: 'DYNAMITE CHICKEN', price: 549, status: 'Active' },
  { id: 'm6', emoji: '🍟', name: 'BBQ WINGS', price: 399, status: 'Active' },
  { id: 'm7', emoji: '🍟', name: 'CRISPY WINGS', price: 299, status: 'Active' },
  { id: 'm8', emoji: '🍟', name: 'SPICY BUFFALO WINGS', price: 399, status: 'Active' },
  { id: 'm9', emoji: '🍟', name: 'FRENCH FRIES', price: 350, status: 'Active' },
  { id: 'm10', emoji: '🍟', name: 'ITALIAN LOADED FRIES', price: 449, status: 'Active' },
  { id: 'm11', emoji: '🍟', name: 'PIZZA FRIES', price: 499, status: 'Active' },
  { id: 'm12', emoji: '🌯', name: 'CHICKEN CHIMICHANGA', price: 499, status: 'Active' },
  { id: 'm13', emoji: '🌯', name: 'CRISP WRAP', price: 399, status: 'Active' },
  { id: 'm14', emoji: '🌯', name: 'CHICKEN BURRITO', price: 399, status: 'Active' },
  { id: 'm15', emoji: '🌯', name: 'TRADITIONAL MALAI BOTI WRAP', price: 449, status: 'Active' },
  { id: 'm16', emoji: '🌯', name: 'BEHARI ROLLS', price: 499, status: 'Active' },
  { id: 'm17', emoji: '🌯', name: 'MEXICANA BEEF WRAP', price: 499, status: 'Active' },
  { id: 'm18', emoji: '🍔', name: 'SPECIAL BURGER', price: 850, status: 'Active' },
  { id: 'm19', emoji: '🍔', name: 'CRISPY BIRD BURGER', price: 450, status: 'Active' },
  { id: 'm20', emoji: '🍔', name: 'MIGHTY TOWER BURGER', price: 650, status: 'Active' },
  { id: 'm21', emoji: '🍔', name: 'PARMESAN CHEESE BURGER', price: 499, status: 'Active' },
  { id: 'm22', emoji: '🍔', name: 'JUNIOR BURGER', price: 299, status: 'Active' },
  { id: 'm23', emoji: '🍔', name: 'SUB CHUNKY BURGER', price: 499, status: 'Active' },
  { id: 'm24', emoji: '🍔', name: 'SUB CHICKEN BURGER', price: 499, status: 'Active' },
  { id: 'm25', emoji: '🍔', name: 'CORNFLEX BURGER', price: 449, status: 'Active' },
  { id: 'm26', emoji: '🍔', name: 'TEX MEX CHICKEN BURGER', price: 499, status: 'Active' },
  { id: 'm27', emoji: '🍔', name: 'MOST WANTED BURGER', price: 499, status: 'Active' },
  { id: 'm28', emoji: '🍔', name: 'NEW MEXICO BURGER', price: 599, status: 'Active' },
  { id: 'm29', emoji: '🥪', name: 'CLUB SANDWICH', price: 499, status: 'Active' },
  { id: 'm30', emoji: '🥪', name: 'FRIED CHICKEN SANDWICH', price: 449, status: 'Active' },
  { id: 'm31', emoji: '🥪', name: 'ROASTED BEEF SANDWICH', price: 599, status: 'Active' },
  { id: 'm32', emoji: '🥪', name: 'GRILLED CHICKEN PANINI', price: 599, status: 'Active' },
  { id: 'm33', emoji: '🥪', name: 'GRILLED BEEF PANINI', price: 699, status: 'Active' },
  { id: 'm34', emoji: '🥪', name: 'SPICY CHUNKY PANINI', price: 449, status: 'Active' },
  { id: 'm35', emoji: '🍝', name: 'ALFREDO DE POLO', price: 649, status: 'Active' },
  { id: 'm36', emoji: '🍝', name: 'PENNE ARBIATA', price: 649, status: 'Active' },
  { id: 'm37', emoji: '🍝', name: 'SOUTHWEST BAKED PASTA', price: 699, status: 'Active' },
  { id: 'm38', emoji: '🍝', name: 'CRUNCHY PASTA', price: 699, status: 'Active' },
  { id: 'm39', emoji: '🍝', name: 'LASAGNA CHICKEN', price: 649, status: 'Active' },
  { id: 'm40', emoji: '🍝', name: 'LASAGNA BEEF', price: 749, status: 'Active' },
  { id: 'm41', emoji: '🥩', name: 'SWISS MUSHROOM STEAK', price: 1499, status: 'Active' },
  { id: 'm42', emoji: '🥩', name: 'MORROCAN STEAK', price: 1499, status: 'Active' },
  { id: 'm43', emoji: '🥩', name: 'MEXICANA STEAK', price: 1499, status: 'Active' },
  { id: 'm44', emoji: '🥩', name: 'CLASSIC PEPPER STEAK', price: 1499, status: 'Active' },
  { id: 'm45', emoji: '🥩', name: 'TARRAGON STEAK', price: 1499, status: 'Active' },
  { id: 'm46', emoji: '🥩', name: 'BUTTER MUSHROOM STEAK', price: 1499, status: 'Active' },
  { id: 'm47', emoji: '🥩', name: 'COMBO STEAK', price: 2099, status: 'Active' },
  { id: 'm48', emoji: '🍜', name: 'CHICKEN CHOWMEIN', price: 799, status: 'Active' },
  { id: 'm49', emoji: '🍜', name: 'CHICKEN CHILLI DRY', price: 999, status: 'Active' },
  { id: 'm50', emoji: '🍜', name: 'BEEF CHILLI DRY', price: 1099, status: 'Active' },
  { id: 'm51', emoji: '🍜', name: 'CHICKEN CASHEW NUTS', price: 1099, status: 'Active' },
  { id: 'm52', emoji: '🍜', name: 'SHASHLIK', price: 1099, status: 'Active' },
  { id: 'm53', emoji: '🍜', name: 'EGG FRIED RICE', price: 349, status: 'Active' },
  { id: 'm54', emoji: '🍜', name: 'CHICKEN FRIED RICE', price: 499, status: 'Active' },
  { id: 'm55', emoji: '🍜', name: 'GARLIC FRIED RICE', price: 349, status: 'Active' },
  { id: 'm56', emoji: '🍜', name: 'VEGETABLES FRIED RICE', price: 349, status: 'Active' },
  { id: 'm57', emoji: '🍕', name: 'SPECIAL PIZZA', prices: { 'SMALL': 799, 'MEDIUM': 1199, 'LARGE': 1699, 'FAMILY': 2399 }, status: 'Active' },
  { id: 'm58', emoji: '🍕', name: 'DEEP DISH PIZZA', prices: { 'SMALL': 799, 'MEDIUM': 1199, 'LARGE': 1699, 'FAMILY': 2399 }, status: 'Active' },
  { id: 'm59', emoji: '🍕', name: 'CROWN CRUST PIZZA', prices: { 'SMALL': 799, 'MEDIUM': 1199, 'LARGE': 1699, 'FAMILY': 2399 }, status: 'Active' },
  { id: 'm60', emoji: '🍕', name: 'CALZONE PIZZA', prices: { 'SMALL': 799, 'MEDIUM': 1199, 'LARGE': 1699, 'FAMILY': 2399 }, status: 'Active' },
  { id: 'm61', emoji: '🍕', name: 'LEBANESE PIZZA', prices: { 'SMALL': 799, 'MEDIUM': 1199, 'LARGE': 1699, 'FAMILY': 2399 }, status: 'Active' },
  { id: 'm62', emoji: '🍕', name: 'CHICKEN TIKKA PIZZA', prices: { 'SMALL': 599, 'MEDIUM': 999, 'LARGE': 1599, 'FAMILY': 2099 }, status: 'Active' },
  { id: 'm63', emoji: '🍕', name: 'FAJITA PIZZA', prices: { 'SMALL': 599, 'MEDIUM': 999, 'LARGE': 1599, 'FAMILY': 2099 }, status: 'Active' },
  { id: 'm64', emoji: '🍕', name: 'CREAMY MELT PIZZA', prices: { 'SMALL': 599, 'MEDIUM': 999, 'LARGE': 1599, 'FAMILY': 2099 }, status: 'Active' },
  { id: 'm65', emoji: '🍕', name: 'FOUR SEASON PIZZA', prices: { 'SMALL': 599, 'MEDIUM': 999, 'LARGE': 1599, 'FAMILY': 2099 }, status: 'Active' },
  { id: 'm66', emoji: '🍕', name: 'BBQ PIZZA', prices: { 'SMALL': 599, 'MEDIUM': 999, 'LARGE': 1599, 'FAMILY': 2099 }, status: 'Active' },
  { id: 'm67', emoji: '🍕', name: 'MALAI BOTI PIZZA', prices: { 'SMALL': 599, 'MEDIUM': 999, 'LARGE': 1599, 'FAMILY': 2099 }, status: 'Active' },
  { id: 'm68', emoji: '🍕', name: 'PHILLY BEEF PIZZA', prices: { 'SMALL': 599, 'MEDIUM': 999, 'LARGE': 1599, 'FAMILY': 2099 }, status: 'Active' },
  { id: 'm69', emoji: '🍕', name: 'PERI PERI PIZZA', prices: { 'SMALL': 599, 'MEDIUM': 999, 'LARGE': 1599, 'FAMILY': 2099 }, status: 'Active' },
  { id: 'm70', emoji: '🥤', name: 'REGULAR SOFT DRINK', price: 100, status: 'Active' },
  { id: 'm71', emoji: '🥤', name: '1 LTR SOFT DRINK', price: 200, status: 'Active' },
  { id: 'm72', emoji: '🥤', name: '1.5 LTR SOFT DRINK', price: 250, status: 'Active' },
  { id: 'm73', emoji: '🥤', name: 'FRESH LIME', price: 150, status: 'Active' },
  { id: 'm74', emoji: '🥤', name: 'MINT MARGARITA', price: 250, status: 'Active' }
];

          let menuItems = [];
          const stored = localStorage.getItem(STORAGE_KEY);
          if (stored) {
            menuItems = JSON.parse(stored);
          } else {
            menuItems = defaultItems;
          }

          const activeItems = menuItems.filter(i => i.status === 'Active');
          
          const categoryNames = {
            '🍟': 'APPETIZERS',
            '🌯': 'ROLLS & WRAPS',
            '🍔': 'BURGERS',
            '🥪': 'SANDWICHES',
            '🍝': 'PASTAS',
            '🥩': 'STEAKS',
            '🍜': 'CHINESE & THAI',
            '🍕': 'PIZZA',
            '🥤': 'BEVERAGES'
          };
          
          const grouped = {};
          activeItems.forEach(item => {
            if(!grouped[item.emoji]) grouped[item.emoji] = [];
            grouped[item.emoji].push(item);
          });

          const order = ['🍕', '🍔', '🍟', '🌯', '🥪', '🍝', '🥩', '🍜', '🥤'];
          const renderCategory = (emoji) => {
            const catName = categoryNames[emoji] || 'OTHER';
            const catDiv = document.createElement('div');
            catDiv.id = 'cat-' + catName.replace(/\s+/g, '-');
            catDiv.className = 'menu-category fade-in';
            catDiv.innerHTML = `<h3 class="category-header">${catName}</h3><div class="menu-grid"></div>`;
            
            const grid = catDiv.querySelector('.menu-grid');
            grouped[emoji].forEach(item => {
              const card = document.createElement('div');
              card.className = 'menu-card';
              if (item.prices) {
                const sizesFull = Object.keys(item.prices); // ['SMALL', 'MEDIUM', 'LARGE', 'FAMILY']
                const sizeMap = { 'SMALL': 'S', 'MEDIUM': 'M', 'LARGE': 'L', 'FAMILY': 'F' };
                
                const chipsHtml = sizesFull.map((sz, idx) => `
                  <button class="size-chip ${idx === 0 ? 'active' : ''}" data-size="${sz}" data-price="${item.prices[sz]}">
                    ${sizeMap[sz] || sz}
                  </button>
                `).join('');

                card.innerHTML = `
                  <h4 class="dish-name">${item.emoji} ${item.name}</h4>
                  <div class="size-selector">
                    ${chipsHtml}
                  </div>
                  <div class="pizza-price-display">Rs. ${item.prices[sizesFull[0]]}</div>
                `;

                const chips = card.querySelectorAll('.size-chip');
                const priceDisp = card.querySelector('.pizza-price-display');
                chips.forEach(chip => {
                  chip.addEventListener('click', () => {
                    chips.forEach(c => c.classList.remove('active'));
                    chip.classList.add('active');
                    priceDisp.innerText = `Rs. ${chip.getAttribute('data-price')}`;
                    updateUI(false);
                  });
                });
              } else {
                card.innerHTML = `
                  <h4 class="dish-name">${item.emoji} ${item.name}</h4>
                  <div class="dish-price">Rs. ${item.price.toFixed(0)}</div>
                `;
              }
              const actionBox = document.createElement('div');
              actionBox.className = 'card-actions';
              card.appendChild(actionBox);
              grid.appendChild(card);
            });
            catContainer.appendChild(catDiv);
            observer.observe(catDiv);
          };

          const finalCategories = [];
          
          order.forEach(emoji => {
            if(grouped[emoji]) {
              renderCategory(emoji);
              finalCategories.push(categoryNames[emoji] || 'OTHER');
            }
          });
          
          Object.keys(grouped).forEach(emoji => {
            if(!order.includes(emoji)) {
              renderCategory(emoji);
              finalCategories.push(categoryNames[emoji] || 'OTHER');
            }
          });

          // Inject top category scroller
          const catNavScroll = document.getElementById('category-nav-scroll');
          if (catNavScroll) {
            finalCategories.forEach(catName => {
              const btn = document.createElement('button');
              btn.className = 'cat-btn';
              btn.innerText = catName;
              btn.onclick = () => {
                const target = document.getElementById('cat-' + catName.replace(/\s+/g, '-'));
                if(target) {
                   const offset = 80;
                   const topPos = target.getBoundingClientRect().top + window.scrollY - offset;
                   window.scrollTo({ top: topPos, behavior: 'smooth' });
                }
              };
              catNavScroll.appendChild(btn);
            });
            observer.observe(catNavScroll);
          }
        }
        // --- DYNAMIC MENU RENDER END ---

        // --- CART SYSTEM ---
        const cartState = {}; // { dishName: { price: number, qty: number } }
        let isDrawerOpen = false;

        const cartDrawer = document.getElementById('cart-drawer');
        const cartOverlay = document.getElementById('cart-overlay');
        const badge = document.getElementById('cart-badge');
        const floatingCart = document.getElementById('floating-cart');
        const btnClose = document.getElementById('close-cart');
        const itemsContainer = document.getElementById('cart-items');
        const subtotalEl = document.getElementById('cart-subtotal');
        const deliveryEl = document.getElementById('cart-delivery');
        const totalEl = document.getElementById('cart-total');
        const waBtn = document.getElementById('whatsapp-checkout');



        function renderCardButton(name, price, container) {
          container.innerHTML = '';
          const qty = cartState[name] ? cartState[name].qty : 0;
          if (qty === 0) {
            const btn = document.createElement('button');
            btn.className = 'btn-add';
            btn.innerText = '+ ADD';
            btn.onclick = () => updateItemQty(name, price, 1);
            container.appendChild(btn);
          } else {
            const wrap = document.createElement('div');
            wrap.className = 'qty-controls';
            
            const btnMinus = document.createElement('button');
            btnMinus.className = 'qty-btn';
            btnMinus.innerText = '−';
            btnMinus.onclick = () => updateItemQty(name, price, qty - 1);
            
            const spanQty = document.createElement('span');
            spanQty.className = 'qty-count';
            spanQty.innerText = qty;

            const btnPlus = document.createElement('button');
            btnPlus.className = 'qty-btn';
            btnPlus.innerText = '+';
            btnPlus.onclick = () => updateItemQty(name, price, qty + 1);

            wrap.appendChild(btnMinus);
            wrap.appendChild(spanQty);
            wrap.appendChild(btnPlus);
            container.appendChild(wrap);
          }
        }

        function updateItemQty(name, price, newQty) {
          if (newQty <= 0) { delete cartState[name]; } 
          else { cartState[name] = { price, qty: newQty }; }
          updateUI(true);
        }

        function updateUI(triggerBounce = false) {
          let totalItems = 0;
          let subtotal = 0;
          
          Object.values(cartState).forEach(item => {
            totalItems += item.qty;
            subtotal += item.price * item.qty;
          });

          // Badge
          if (totalItems > 0) {
            badge.innerText = totalItems;
            badge.classList.remove('hidden');
            if(triggerBounce) {
              floatingCart.classList.remove('bounce');
              void floatingCart.offsetWidth; // trigger reflow
              floatingCart.classList.add('bounce');
            }
          } else {
            badge.classList.add('hidden');
          }

          // Card buttons update
          const allCards = document.querySelectorAll('.menu-card');
          allCards.forEach(card => {
            const dishNameBase = card.querySelector('.dish-name').innerText;
            const container = card.querySelector('.card-actions');
            const activeChip = card.querySelector('.size-chip.active');
            
            let dishName = dishNameBase;
            let price;
            
            if (activeChip) {
              const size = activeChip.getAttribute('data-size');
              dishName = `${dishNameBase} (${size})`;
              price = parseFloat(activeChip.getAttribute('data-price'));
            } else {
              const priceEl = card.querySelector('.dish-price');
              if (priceEl) {
                price = parseFloat(priceEl.innerText.replace('Rs. ', ''));
              }
            }

            if(container) renderCardButton(dishName, price, container);
          });

          // Drawer update
          itemsContainer.innerHTML = '';
          if (totalItems === 0) {
            itemsContainer.innerHTML = '<p class="empty-state">CART IS EMPTY. FIX THAT.</p>';
            waBtn.disabled = true;
            subtotalEl.innerText = 'Rs. 0';
            deliveryEl.innerText = 'Rs. 0';
            deliveryEl.className = '';
            totalEl.innerText = 'Rs. 0';
          } else {
            Object.entries(cartState).forEach(([name, data]) => {
              const row = document.createElement('div');
              row.className = 'cart-item-row';
              row.innerHTML = `
                <div class="ci-info">
                  <div class="ci-name">${name}</div>
                  <div class="ci-price">Rs. ${(data.price * data.qty).toFixed(0)}</div>
                </div>
                <div class="ci-qty-group">
                  <span class="ci-qty">${data.qty}x</span>
                  <button class="ci-remove" aria-label="Remove">&times;</button>
                </div>
              `;
              row.querySelector('.ci-remove').onclick = () => updateItemQty(name, data.price, 0);
              itemsContainer.appendChild(row);
            });

            waBtn.disabled = false;
            subtotalEl.innerText = `Rs. ${subtotal.toFixed(0)}`;
            let delivery = 200;
            if (subtotal >= 3000) {
              deliveryEl.innerHTML = 'FREE &nbsp;🔥';
              deliveryEl.classList.add('free-delivery');
              delivery = 0;
            } else {
              deliveryEl.innerText = `Rs. ${delivery.toFixed(0)}`;
              deliveryEl.classList.remove('free-delivery');
            }
            totalEl.innerText = `Rs. ${(subtotal + delivery).toFixed(0)}`;
          }
        }

        // WhatsApp Checkout logic with User details Modal
        const checkoutModal = document.getElementById('checkout-modal');
        const custNameInput = document.getElementById('cust-name');
        const custPhoneInput = document.getElementById('cust-phone');
        const custLocationInput = document.getElementById('cust-location');
        const checkoutError = document.getElementById('checkout-error');
        const confirmBtn = document.getElementById('confirm-order-btn');
        const cancelBtn = document.getElementById('cancel-checkout-btn');

        waBtn.onclick = () => {
          if (waBtn.disabled) return;
          checkoutError.classList.add('hidden');
          checkoutModal.classList.remove('hidden');
        };

        cancelBtn.onclick = () => {
          checkoutModal.classList.add('hidden');
        };

        confirmBtn.onclick = () => {
          const custName = custNameInput.value.trim();
          const custPhone = custPhoneInput.value.trim();
          const custLocation = custLocationInput.value.trim();

          if (!custName || !custPhone || !custLocation) {
            checkoutError.classList.remove('hidden');
            return;
          }

          let message = "🧀 *CHEEZARILLA ORDER* 🧀\n\n📋 *Items:*\n";
          let subtotal = 0;
          Object.entries(cartState).forEach(([name, data]) => {
            message += `- ${data.qty}x ${name} — Rs. ${(data.price * data.qty).toFixed(0)}\n`;
            subtotal += data.price * data.qty;
          });
          
          let deliveryStr = "Rs. 200";
          let total = subtotal + 200;
          if (subtotal >= 3000) {
            deliveryStr = "FREE 🔥";
            total = subtotal;
          }

          message += `\n💰 *Subtotal:* Rs. ${subtotal.toFixed(0)}\n`;
          message += `🚚 *Delivery:* ${deliveryStr}\n`;
          message += `✅ *TOTAL:* Rs. ${total.toFixed(0)}\n\n`;
          
          message += `👤 *Customer:* ${custName}\n`;
          message += `📞 *Phone:* ${custPhone}\n`;
          message += `📍 *Address:* ${custLocation}`;

          const encoded = encodeURIComponent(message);
          const phoneNumber = "03115901551"; 
          
          checkoutModal.classList.add('hidden');
          isDrawerOpen = false;
          cartDrawer.classList.remove('open');
          cartOverlay.classList.remove('active');

          window.open(`https://wa.me/${phoneNumber}?text=${encoded}`, '_blank');
        };

        const toggleCart = () => {
          isDrawerOpen = !isDrawerOpen;
          cartDrawer.classList.toggle('open', isDrawerOpen);
          cartOverlay.classList.toggle('active', isDrawerOpen);
        };
        if(floatingCart) floatingCart.onclick = toggleCart;
        if(btnClose) btnClose.onclick = toggleCart;
        if(cartOverlay) cartOverlay.onclick = toggleCart;

        // Init
        updateUI();
      });
