// Ayurvedic Medicine Directory & Complete E-Commerce Store Page
window.Cart = {
  items: JSON.parse(localStorage.getItem('ayurveda_cart') || '[]'),

  save() {
    localStorage.setItem('ayurveda_cart', JSON.stringify(this.items));
    this.updateBadge();
  },

  addItem(med, qty = 1) {
    const existing = this.items.find((i) => i.id === med._id || i.name === med.name);
    if (existing) {
      existing.quantity += qty;
    } else {
      this.items.push({
        id: med._id || med.name,
        name: med.name,
        sanskritName: med.sanskritName,
        formulationType: med.formulationType,
        price: med.discountPrice || med.price || 199,
        originalPrice: med.price || 240,
        packSize: med.packSize || 'Standard Pack',
        quantity: qty,
      });
    }
    this.save();
    this.openDrawer();
  },

  updateQuantity(id, delta) {
    const item = this.items.find((i) => i.id === id);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) {
      this.items = this.items.filter((i) => i.id !== id);
    }
    this.save();
    this.renderDrawer();
  },

  removeItem(id) {
    this.items = this.items.filter((i) => i.id !== id);
    this.save();
    this.renderDrawer();
  },

  clear() {
    this.items = [];
    this.save();
    this.renderDrawer();
  },

  getCount() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  },

  getSubtotal() {
    return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  },

  updateBadge() {
    const badges = document.querySelectorAll('.cart-count-badge');
    badges.forEach((b) => {
      const count = this.getCount();
      b.innerText = count;
      b.style.display = count > 0 ? 'inline-block' : 'none';
    });
  },

  openDrawer() {
    let drawer = document.getElementById('cart-drawer-overlay');
    if (!drawer) {
      drawer = document.createElement('div');
      drawer.id = 'cart-drawer-overlay';
      drawer.className = 'modal-overlay';
      drawer.onclick = (e) => {
        if (e.target === drawer) Cart.closeDrawer();
      };
      document.body.appendChild(drawer);
    }
    this.renderDrawer();
  },

  closeDrawer() {
    const drawer = document.getElementById('cart-drawer-overlay');
    if (drawer) drawer.remove();
  },

  renderDrawer() {
    const drawer = document.getElementById('cart-drawer-overlay');
    if (!drawer) return;

    const count = this.getCount();
    const subtotal = this.getSubtotal();
    const shipping = subtotal >= 499 || subtotal === 0 ? 0 : 50;
    const gst = Math.round(subtotal * 0.05);
    const total = subtotal + shipping + gst;

    drawer.innerHTML = `
      <div style="position: fixed; top: 0; right: 0; width: 440px; max-width: 90vw; height: 100vh; background: #ffffff; box-shadow: -4px 0 25px rgba(0,0,0,0.15); display: flex; flex-direction: column; z-index: 9999; animation: slideIn 0.25s ease-out;">
        <!-- Drawer Header -->
        <div style="padding: 20px 24px; border-bottom: 1px solid #e2e8f0; display: flex; justify-content: space-between; items-center; background: #f8fafc;">
          <div class="flex items-center gap-2">
            <span style="font-size: 22px;">🛒</span>
            <h2 style="font-size: 18px; font-weight: 800; color: #1b5e20;">Ayurvedic Pharmacy Cart (${count})</h2>
          </div>
          <button class="btn btn-sm btn-outline" onclick="Cart.closeDrawer()" style="padding: 2px 8px;">✕ Close</button>
        </div>

        <!-- Cart Items List -->
        <div style="flex: 1; overflow-y: auto; padding: 20px 24px;">
          ${
            this.items.length === 0
              ? `
            <div class="text-center" style="padding: 60px 20px;">
              <span style="font-size: 48px; display: block; margin-bottom: 12px;">🏺</span>
              <p style="color: #64748b; font-size: 15px; font-weight: 500;">Your pharmacy cart is empty.</p>
              <p style="color: #94a3b8; font-size: 13px; margin-top: 4px;">Explore classical formulations and add them to order.</p>
            </div>
          `
              : `
            <div class="flex flex-col gap-3">
              ${this.items
                .map(
                  (item) => `
                <div style="display: flex; gap: 12px; padding: 12px; border: 1px solid #e2e8f0; border-radius: 8px; background: #ffffff;">
                  <div style="width: 48px; height: 48px; border-radius: 6px; overflow: hidden; background: #eef7f0; flex-shrink: 0;">
                    <img src="${window.MedicinesPage ? window.MedicinesPage.getMedImage(item) : 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500&auto=format&fit=crop&q=80'}" alt="${item.name}" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.src='https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500&auto=format&fit=crop&q=80'" />
                  </div>
                  <div style="flex: 1;">
                    <div style="font-weight: 700; color: #1e293b; font-size: 14px;">${item.name}</div>
                    <div style="font-size: 11px; color: #64748b;">${item.packSize} • ₹${item.price} each</div>
                    <div style="display: flex; justify-content: space-between; items-center; margin-top: 8px;">
                      <div class="flex items-center gap-2">
                        <button class="btn btn-sm btn-outline" style="padding: 1px 8px; font-size: 12px;" onclick="Cart.updateQuantity('${item.id}', -1)">-</button>
                        <span style="font-size: 13px; font-weight: 700; min-width: 18px; text-align: center;">${item.quantity}</span>
                        <button class="btn btn-sm btn-outline" style="padding: 1px 8px; font-size: 12px;" onclick="Cart.updateQuantity('${item.id}', 1)">+</button>
                      </div>
                      <strong style="color: #1b5e20; font-size: 14px;">₹${item.price * item.quantity}</strong>
                    </div>
                  </div>
                  <button onclick="Cart.removeItem('${item.id}')" style="background: none; border: none; color: #94a3b8; cursor: pointer; padding: 0 4px;" title="Remove">✕</button>
                </div>
              `
                )
                .join('')}
            </div>
          `
          }
        </div>

        <!-- Order Summary & Checkout -->
        ${
          this.items.length > 0
            ? `
          <div style="padding: 20px 24px; border-top: 1px solid #e2e8f0; background: #f8fafc;">
            <div style="font-size: 13px; color: #475569; display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px;">
              <div class="flex justify-between"><span>Subtotal:</span><strong>₹${subtotal}</strong></div>
              <div class="flex justify-between">
                <span>Shipping:</span>
                <strong style="color: ${shipping === 0 ? '#16a34a' : '#475569'};">${shipping === 0 ? 'FREE (Orders > ₹499)' : '₹' + shipping}</strong>
              </div>
              <div class="flex justify-between"><span>Estimated GST (5%):</span><span>₹${gst}</span></div>
              <div class="flex justify-between pt-2 border-t" style="border-color: #cbd5e1; font-size: 16px; color: #1e293b;">
                <strong>Grand Total:</strong>
                <strong style="color: #1b5e20;">₹${total}</strong>
              </div>
            </div>

            <button class="btn btn-primary w-full" style="padding: 12px; font-size: 15px; font-weight: 700;" onclick="Cart.openCheckoutModal()">
              Proceed to Secure Checkout &rarr;
            </button>
          </div>
        `
            : ''
        }
      </div>
    `;
  },

  openCheckoutModal() {
    this.closeDrawer();
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.id = 'checkout-modal';
    modal.onclick = (e) => {
      if (e.target === modal) modal.remove();
    };

    const subtotal = this.getSubtotal();
    const shipping = subtotal >= 499 ? 0 : 50;
    const gst = Math.round(subtotal * 0.05);
    const total = subtotal + shipping + gst;

    const user = window.ApiClient.getUser() || {};

    modal.innerHTML = `
      <div class="modal-content" style="max-width: 640px; max-height: 90vh; overflow-y: auto;">
        <div class="flex justify-between items-center mb-4">
          <div class="flex items-center gap-2">
            <span style="font-size: 24px;">📦</span>
            <h2 style="font-size: 20px; font-weight: 800; color: #1b5e20;">Delivery Details & Checkout</h2>
          </div>
          <button class="btn btn-sm btn-outline" onclick="this.closest('.modal-overlay').remove()">✕</button>
        </div>

        <form onsubmit="Cart.processOrder(event)" class="flex flex-col gap-3">
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label style="font-size: 12px; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Full Name</label>
              <input type="text" id="order-name" class="input" required value="${user.firstName ? user.firstName + ' ' + (user.lastName || '') : 'Rahul Verma'}" />
            </div>
            <div>
              <label style="font-size: 12px; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Phone Number (for Delivery SMS)</label>
              <input type="tel" id="order-phone" class="input" required value="${user.phoneNumber || '+91 98765 43210'}" />
            </div>
          </div>

          <div>
            <label style="font-size: 12px; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">Delivery Address (House / Street)</label>
            <input type="text" id="order-street" class="input" required placeholder="e.g. 42 MG Road, Indiranagar" value="42 MG Road, Indiranagar" />
          </div>

          <div class="grid grid-cols-3 gap-3">
            <div>
              <label style="font-size: 12px; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">City</label>
              <input type="text" id="order-city" class="input" required value="Bengaluru" />
            </div>
            <div>
              <label style="font-size: 12px; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">State</label>
              <input type="text" id="order-state" class="input" required value="Karnataka" />
            </div>
            <div>
              <label style="font-size: 12px; font-weight: 600; color: #374151; display: block; margin-bottom: 4px;">PIN Code</label>
              <input type="text" id="order-pincode" class="input" required value="560038" />
            </div>
          </div>

          <!-- Payment Options -->
          <div style="margin-top: 8px;">
            <label style="font-size: 13px; font-weight: 700; color: #1e293b; display: block; margin-bottom: 6px;">Select Payment Method</label>
            <div class="flex flex-col gap-2">
              <label class="flex items-center gap-3 p-3 rounded-lg border cursor-pointer" style="border-color: #16a34a; background: #f0fdf4;">
                <input type="radio" name="payment_method" value="COD" checked />
                <div>
                  <strong style="color: #15803d; font-size: 13px;">💵 Cash on Delivery (COD) / Pay on Arrival</strong>
                  <span style="display: block; font-size: 11px; color: #64748b;">Pay securely with Cash or UPI scanner when the parcel arrives at your doorstep.</span>
                </div>
              </label>

              <label class="flex items-center gap-3 p-3 rounded-lg border cursor-pointer" style="border-color: #e2e8f0;">
                <input type="radio" name="payment_method" value="UPI" />
                <div>
                  <strong style="color: #1e293b; font-size: 13px;">📱 Instant UPI (Google Pay / PhonePe / Paytm / BHIM)</strong>
                  <span style="display: block; font-size: 11px; color: #64748b;">0% payment processing fees; instant confirmation.</span>
                </div>
              </label>

              <label class="flex items-center gap-3 p-3 rounded-lg border cursor-pointer" style="border-color: #e2e8f0;">
                <input type="radio" name="payment_method" value="CARD" />
                <div>
                  <strong style="color: #1e293b; font-size: 13px;">💳 Credit / Debit Card (Visa / Mastercard / RuPay)</strong>
                  <span style="display: block; font-size: 11px; color: #64748b;">256-bit encrypted checkout with 3D Secure OTP.</span>
                </div>
              </label>
            </div>
          </div>

          <!-- Total Due Box -->
          <div style="background: #f8fafc; border-radius: 8px; padding: 14px; border: 1px solid #e2e8f0; margin-top: 6px;">
            <div class="flex justify-between items-center">
              <div>
                <span style="font-size: 12px; color: #64748b;">Total Amount Payable:</span>
                <div style="font-size: 11px; color: #16a34a;">Includes Free Ayurvedic Physician Verification</div>
              </div>
              <strong style="font-size: 22px; color: #1b5e20;">₹${total}</strong>
            </div>
          </div>

          <div class="flex justify-end gap-3 mt-4">
            <button type="button" class="btn btn-outline" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
            <button type="submit" class="btn btn-primary" id="place-order-btn" style="padding: 10px 24px; font-weight: 700;">
              Confirm & Place Ayurvedic Order &rarr;
            </button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(modal);
  },

  processOrder(e) {
    if (e) e.preventDefault();
    const btn = document.getElementById('place-order-btn');
    if (btn) {
      btn.disabled = true;
      btn.innerText = 'Transmitting Order to Central Pharmacy...';
    }

    const orderId = 'AYUR-' + Math.floor(100000 + Math.random() * 900000);
    const name = document.getElementById('order-name')?.value || 'Valued Patient';
    const street = document.getElementById('order-street')?.value || 'MG Road';
    const city = document.getElementById('order-city')?.value || 'Bengaluru';
    const pincode = document.getElementById('order-pincode')?.value || '560038';
    const payment = document.querySelector('input[name="payment_method"]:checked')?.value || 'COD';

    const orderItems = [...this.items];
    const subtotal = this.getSubtotal();
    const shipping = subtotal >= 499 ? 0 : 50;
    const gst = Math.round(subtotal * 0.05);
    const total = subtotal + shipping + gst;

    // Clear cart
    this.clear();

    const checkoutModal = document.getElementById('checkout-modal');
    if (checkoutModal) {
      checkoutModal.innerHTML = `
        <div class="modal-content" style="max-width: 640px; padding: 32px 28px;">
          <div class="text-center mb-4">
            <div style="font-size: 54px; margin-bottom: 10px;">🎉</div>
            <span class="badge badge-success" style="font-size: 12px; padding: 6px 14px;">Order Placed Successfully!</span>
            <h2 style="font-size: 22px; font-weight: 800; color: #166534; margin-top: 8px;">
              Thank You, ${name}!
            </h2>
            <p style="color: #64748b; font-size: 14px; margin-top: 4px;">
              Your order <strong>#${orderId}</strong> has been confirmed and forwarded to the Central Ayurvedic Dispensary.
            </p>
          </div>

          <!-- Itemized Receipt Box -->
          <div style="background: #f8fafc; border-radius: 8px; padding: 18px; border: 1px solid #e2e8f0; font-size: 13px;">
            <div class="flex justify-between items-center mb-3 pb-2 border-b" style="border-color: #e2e8f0;">
              <div>
                <strong>Order ID:</strong> #${orderId}<br/>
                <span style="color: #64748b; font-size: 12px;">Payment: ${payment === 'COD' ? 'Cash on Delivery' : payment}</span>
              </div>
              <div class="text-right">
                <strong>Expected Delivery:</strong><br/>
                <span style="color: #16a34a; font-weight: 600;">Within 3-4 Business Days</span>
              </div>
            </div>

            <div class="flex flex-col gap-2 mb-3">
              ${orderItems
                .map(
                  (item) => `
                <div class="flex justify-between">
                  <span>${item.name} (${item.packSize}) × ${item.quantity}</span>
                  <strong>₹${item.price * item.quantity}</strong>
                </div>
              `
                )
                .join('')}
            </div>

            <div class="border-t pt-2 flex justify-between" style="border-color: #cbd5e1;">
              <span>Subtotal:</span><strong>₹${subtotal}</strong>
            </div>
            <div class="flex justify-between"><span>Shipping:</span><span>${shipping === 0 ? 'FREE' : '₹' + shipping}</span></div>
            <div class="flex justify-between"><span>GST (5%):</span><span>₹${gst}</span></div>
            <div class="flex justify-between pt-2 border-t font-bold text-base" style="border-color: #cbd5e1; color: #1b5e20;">
              <span>Total Paid / Due:</span><span>₹${total}</span>
            </div>
          </div>

          <!-- Shipping Address -->
          <div style="margin-top: 14px; padding: 10px 14px; background: #f0fdf4; border-radius: 6px; font-size: 12px; color: #166534; border: 1px solid #bbf7d0;">
            📍 <strong>Shipping To:</strong> ${street}, ${city} - ${pincode}
          </div>

          <div class="flex justify-center gap-3 mt-6">
            <button class="btn btn-outline" onclick="window.print()">🖨️ Print Invoice Receipt</button>
            <button class="btn btn-primary" onclick="this.closest('.modal-overlay').remove(); Router.navigate('medicines');">
              Continue Shopping
            </button>
          </div>
        </div>
      `;
    }
  },
};

// Ayurvedic Medicine Directory Page
window.MedicinesPage = {
  medicinesList: [],
  selectedMedicine: null,
  recommendedFilter: null,
  spotlightId: null,

  getMedImage(m) {
    if (m && m.image && typeof m.image === 'string' && m.image.startsWith('http')) return m.image;
    const name = (m?.name || '').toLowerCase();
    const type = (m?.formulationType || m?.category || '').toLowerCase();
    if (name.includes('triphala')) return 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500&auto=format&fit=crop&q=80';
    if (name.includes('ashwagandha')) return 'https://images.unsplash.com/photo-1514733670139-4d87a1941d55?w=500&auto=format&fit=crop&q=80';
    if (name.includes('brahmi')) return 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=500&auto=format&fit=crop&q=80';
    if (name.includes('chyawanprash')) return 'https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=500&auto=format&fit=crop&q=80';
    if (name.includes('yograj') || name.includes('kaishore') || type.includes('vati') || type.includes('guggulu')) return 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80';
    if (name.includes('avipattikar')) return 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&auto=format&fit=crop&q=80';
    if (name.includes('sitopaladi') || type.includes('churna')) return 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?w=500&auto=format&fit=crop&q=80';
    if (name.includes('thailam') || name.includes('taila') || type.includes('taila')) return 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500&auto=format&fit=crop&q=80';
    if (name.includes('kwath') || type.includes('arishta') || type.includes('asava')) return 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&auto=format&fit=crop&q=80';
    return 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500&auto=format&fit=crop&q=80';
  },

  async render() {
    const t = (k) => window.I18n.t(k);

    return `
      <div class="container" style="padding: 40px 20px;">
        <div class="card mb-6" style="border-left: 5px solid #1b5e20; background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%);">
          <div class="flex justify-between items-center flex-wrap gap-4">
            <div>
              <div class="flex items-center gap-2">
                <span style="font-size: 32px;">🏺</span>
                <h1 style="font-size: 28px; font-weight: 800; color: #1b5e20;">${t('medicines.title')}</h1>
              </div>
              <p style="color: #4b6350; font-size: 15px; margin-top: 4px; line-height: 1.5;">
                ${t('medicines.subtitle')}
              </p>
            </div>
            <div>
              <button class="btn btn-secondary flex items-center gap-2" onclick="Cart.openDrawer()" style="font-weight: 700; font-size: 14px;">
                🛒 View Cart (<span class="cart-count-badge">${Cart.getCount()}</span>)
              </button>
            </div>
          </div>
        </div>

        <!-- Triage Condition Recommendation Banner -->
        ${
          this.recommendedFilter
            ? `
          <div id="recommended-condition-banner" class="card mb-6" style="background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%); border: 2px solid #10b981; box-shadow: 0 4px 20px rgba(16, 185, 129, 0.15);">
            <div class="flex justify-between items-center flex-wrap gap-4">
              <div class="flex items-center gap-3">
                <div style="width: 48px; height: 48px; border-radius: 10px; background: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 26px; box-shadow: 0 2px 8px rgba(0,0,0,0.06);">
                  🎯
                </div>
                <div>
                  <div class="flex items-center gap-2">
                    <span class="badge badge-success" style="font-size: 11px; text-transform: uppercase; font-weight: 700;">
                      Clinical Triage Prescription Match
                    </span>
                    <span style="font-size: 12px; color: #047857; font-weight: 600;">&bull; Authentic Pharmacopoeia</span>
                  </div>
                  <h2 style="font-size: 20px; font-weight: 800; color: #064e3b; margin-top: 2px;">
                    Recommended Formulations for: <span style="color: #047857;">"${this.recommendedFilter.symptomQuery}"</span>
                  </h2>
                  <p style="font-size: 13px; color: #065f46; margin-top: 2px;">
                    Classical Ayurvedic formulations indicated for your reported condition, doshic profile, and affected channels.
                  </p>
                </div>
              </div>
              <div class="flex gap-2 items-center flex-wrap">
                ${
                  this.recommendedFilter.onlyRecommended
                    ? `
                  <button class="btn btn-sm btn-outline" style="border-color: #065f46; color: #064e3b; background: #ffffff; font-weight: 700; padding: 6px 14px;" onclick="MedicinesPage.showAllMedicines()">
                    👁️ Show All 16 Formulations
                  </button>
                `
                    : `
                  <button class="btn btn-sm btn-outline" style="border-color: #065f46; color: #064e3b; background: #ffffff; font-weight: 700; padding: 6px 14px;" onclick="MedicinesPage.filterToRecommended()">
                    🎯 Show Recommended Only
                  </button>
                `
                }
                <button class="btn btn-sm" style="background: #047857; color: #ffffff; font-weight: 700; padding: 6px 14px; border: none;" onclick="MedicinesPage.clearRecommendedFilter()">
                  ✕ Clear Filter
                </button>
              </div>
            </div>
          </div>
        `
            : ''
        }

        <!-- Search & Filter Bar -->
        <div class="flex justify-between items-center mb-6 flex-wrap gap-4">
          <div class="flex gap-3 flex-wrap" style="flex: 1;">
            <input
              type="text"
              id="med-search-input"
              class="input"
              placeholder="Search by medicine name, Sanskrit name, ingredient, or symptom..."
              style="min-width: 320px; flex: 1;"
              oninput="MedicinesPage.filterMedicines()"
            />
            <select id="med-cat-filter" class="select" style="width: 200px;" onchange="MedicinesPage.filterMedicines()">
              <option value="">All Health Categories</option>
              <option value="Digestion">Digestion & Detox</option>
              <option value="Joints">Joints & Bones</option>
              <option value="Mind">Mind & Memory</option>
              <option value="Immunity">Immunity & Rasayana</option>
              <option value="Respiratory">Respiratory Health</option>
              <option value="Skin">Skin & Detox</option>
            </select>
            <select id="med-form-filter" class="select" style="width: 180px;" onchange="MedicinesPage.filterMedicines()">
              <option value="">All Formulations</option>
              <option value="Churna">Churna (Powder)</option>
              <option value="Vati">Vati (Tablet)</option>
              <option value="Asava/Arishta">Asava/Arishta (Tonic)</option>
              <option value="Avaleha">Avaleha (Jam/Paste)</option>
              <option value="Taila">Taila (Medicated Oil)</option>
            </select>
          </div>
        </div>

        <!-- Medicine Cards Grid -->
        <div id="medicines-grid" class="grid grid-cols-3 gap-6">
          <div class="card text-center" style="grid-column: span 3; padding: 50px;">
            <div class="spinner" style="width: 30px; height: 30px; margin: 0 auto 10px; border: 3px solid #1b5e20; border-top-color: transparent; border-radius: 50%; animation: spin 0.8s linear infinite;"></div>
            <em>Loading authentic pharmacopoeia repository...</em>
          </div>
        </div>

        <!-- Monograph Modal -->
        <div id="med-modal-area"></div>
      </div>
    `;
  },

  async afterRender() {
    Cart.updateBadge();
    try {
      const res = await window.ApiClient.getMedicines();
      this.medicinesList = res.data || [];

      if (this.recommendedFilter) {
        this.applyRecommendedScoring();
        if (this.recommendedFilter.onlyRecommended) {
          const recOnly = this.medicinesList.filter((m) => m._isRecommended);
          this.renderGrid(recOnly.length > 0 ? recOnly : this.medicinesList);
        } else {
          this.renderGrid(this.medicinesList);
        }
      } else {
        this.renderGrid(this.medicinesList);
      }

      if (this.spotlightId) {
        const idToOpen = this.spotlightId;
        this.spotlightId = null;
        setTimeout(() => this.showMonograph(idToOpen), 150);
      }
    } catch (err) {
      document.getElementById('medicines-grid').innerHTML = `
        <div class="card" style="grid-column: span 3; border-color: #ef4444; color: #b91c1c;">
          Failed to load medicines: ${err.message}
        </div>
      `;
    }
  },

  applyRecommendedScoring() {
    if (!this.recommendedFilter) return;
    const filter = this.recommendedFilter;
    const recNames = (filter.recommendedNames || []).map((n) => n.toLowerCase());
    const recIds = filter.recommendedIds || [];
    const sWords = (filter.symptomNames || []).join(' ').toLowerCase();

    this.medicinesList.forEach((m) => {
      const mName = (m.name || '').toLowerCase();
      const mInd = (m.classicalIndications || []).join(' ').toLowerCase();
      const mCat = (m.category || '').toLowerCase();

      const isDirectName = recNames.some((rn) => mName.includes(rn) || rn.includes(mName));
      const isDirectId = recIds.includes(m._id || m.id);
      const isCat = filter.category && mCat.includes(filter.category.toLowerCase());

      let keywordMatch = false;
      if (sWords.includes('joint') || sWords.includes('pain') || sWords.includes('stiff') || sWords.includes('knee') || sWords.includes('back')) {
        if (mName.includes('yograj') || mName.includes('maharasnadi') || mName.includes('mahanarayan')) keywordMatch = true;
      }
      if (sWords.includes('acid') || sWords.includes('heartburn') || sWords.includes('digest') || sWords.includes('gas') || sWords.includes('bloat') || sWords.includes('constipat')) {
        if (mName.includes('avipattikar') || mName.includes('triphala')) keywordMatch = true;
      }
      if (sWords.includes('cough') || sWords.includes('cold') || sWords.includes('congest') || sWords.includes('sinus') || sWords.includes('throat')) {
        if (mName.includes('sitopaladi') || mName.includes('anu thailam') || mName.includes('chyawanprash')) keywordMatch = true;
      }
      if (sWords.includes('sleep') || sWords.includes('insomnia') || sWords.includes('stress') || sWords.includes('anxiety') || sWords.includes('headache')) {
        if (mName.includes('brahmi') || mName.includes('ashwagandha') || mName.includes('shankhapushpi')) keywordMatch = true;
      }
      if (sWords.includes('skin') || sWords.includes('rash') || sWords.includes('itch') || sWords.includes('acne') || sWords.includes('gout')) {
        if (mName.includes('kaishore') || mName.includes('khadirarishta')) keywordMatch = true;
      }

      m._isRecommended = isDirectName || isDirectId || isCat || keywordMatch;
    });

    // Sort recommended to top
    this.medicinesList.sort((a, b) => (b._isRecommended ? 1 : 0) - (a._isRecommended ? 1 : 0));
  },

  showAllMedicines() {
    if (this.recommendedFilter) {
      this.recommendedFilter.onlyRecommended = false;
    }
    this.render().then((html) => {
      document.getElementById('main-root').innerHTML = html;
      this.afterRender();
    });
  },

  filterToRecommended() {
    if (this.recommendedFilter) {
      this.recommendedFilter.onlyRecommended = true;
    }
    this.render().then((html) => {
      document.getElementById('main-root').innerHTML = html;
      this.afterRender();
    });
  },

  clearRecommendedFilter() {
    this.recommendedFilter = null;
    const banner = document.getElementById('recommended-condition-banner');
    if (banner) banner.remove();
    const searchInput = document.getElementById('med-search-input');
    if (searchInput) searchInput.value = '';
    const catFilter = document.getElementById('med-cat-filter');
    if (catFilter) catFilter.value = '';
    this.medicinesList.forEach((m) => (m._isRecommended = false));
    this.filterMedicines();
  },

  filterMedicines() {
    const q = document.getElementById('med-search-input')?.value.toLowerCase() || '';
    const cat = document.getElementById('med-cat-filter')?.value.toLowerCase() || '';
    const form = document.getElementById('med-form-filter')?.value || '';

    const filtered = this.medicinesList.filter((m) => {
      const name = (m.name || '').toLowerCase();
      const skt = (m.sanskritName || '').toLowerCase();
      const cmn = (m.commonName || '').toLowerCase();
      const ind = (m.classicalIndications || []).join(' ').toLowerCase();
      const ing = (m.keyIngredients || []).join(' ').toLowerCase();
      const medCat = (m.category || '').toLowerCase();

      const matchesQ = !q || name.includes(q) || skt.includes(q) || cmn.includes(q) || ind.includes(q) || ing.includes(q);
      const matchesCat = !cat || medCat.includes(cat);
      const matchesForm = !form || m.formulationType === form;

      return matchesQ && matchesCat && matchesForm;
    });

    this.renderGrid(filtered);
  },

  renderGrid(list) {
    const container = document.getElementById('medicines-grid');
    if (!container) return;

    if (list.length === 0) {
      container.innerHTML = `
        <div class="card text-center" style="grid-column: span 3; padding: 50px;">
          <span style="font-size: 36px; display: block; margin-bottom: 8px;">🏺</span>
          <p style="color: #64748b; font-size: 15px;">No medicines found matching the search criteria.</p>
          <button class="btn btn-sm btn-outline mt-3" onclick="document.getElementById('med-search-input').value=''; document.getElementById('med-cat-filter').value=''; document.getElementById('med-form-filter').value=''; MedicinesPage.clearRecommendedFilter();">
            Reset Filters
          </button>
        </div>
      `;
      return;
    }

    container.innerHTML = list
      .map(
        (m, idx) => `
      <div class="card flex flex-col justify-between" style="${
        m._isRecommended
          ? 'border: 2px solid #86efac; background: linear-gradient(180deg, #f0fdf4 0%, #ffffff 80px); box-shadow: 0 4px 20px rgba(22, 163, 74, 0.12);'
          : 'border: 1px solid #e2e8e3; box-shadow: 0 4px 16px rgba(0,0,0,0.03);'
      } transition: transform 0.2s ease;">
        <div>
          <!-- Top Badges -->
          <div class="flex justify-between items-center mb-2 flex-wrap gap-1">
            ${
              m._isRecommended
                ? `
              <span class="badge" style="background: #16a34a; color: #ffffff; font-size: 10px; font-weight: 700; padding: 2px 8px; box-shadow: 0 2px 6px rgba(22, 163, 74, 0.3);">
                🎯 Recommended for Your Condition
              </span>
            `
                : ''
            }
            <div class="flex gap-1 items-center ml-auto">
              <span class="badge badge-warning" style="font-size: 10.5px; text-transform: uppercase;">
                ${m.formulationType}
              </span>
              <span class="badge badge-success" style="font-size: 10.5px;">
                ⭐ ${m.rating || 4.8}
              </span>
            </div>
          </div>

          <!-- Medicine Formulation Image -->
          <div style="width: 100%; height: 160px; border-radius: 8px; overflow: hidden; margin-top: 6px; margin-bottom: 12px; background: #f1f5f9; box-shadow: 0 1px 4px rgba(0,0,0,0.06);">
            <img src="${MedicinesPage.getMedImage(m)}" alt="${m.name}" style="width: 100%; height: 100%; object-fit: cover;" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500&auto=format&fit=crop&q=80'" />
          </div>

          <h3 style="font-size: 17px; font-weight: 800; color: #1b5e20;">
            ${m.name}
          </h3>
          <div style="font-size: 13px; color: #64748b; margin-top: 1px;">
            ${m.sanskritName || ''} • <em style="font-size: 12px;">${m.commonName || ''}</em>
          </div>

          <!-- Pack Size & Stock -->
          <div class="flex gap-2 items-center mt-2" style="font-size: 11px;">
            <span style="background: #f1f5f9; padding: 2px 6px; border-radius: 4px; color: #475569;">
              📦 ${m.packSize || 'Standard Pack'}
            </span>
            <span style="color: #16a34a; font-weight: 600;">
              ✓ In Stock
            </span>
          </div>

          <!-- Classical Indications Tags -->
          <div class="mt-3">
            <strong style="font-size: 11px; color: #64748b; text-transform: uppercase; display: block; margin-bottom: 4px;">Primary Indications:</strong>
            <div class="flex flex-wrap gap-1">
              ${(m.classicalIndications || [])
                .slice(0, 3)
                .map((ind) => `<span class="badge" style="background: #f0fdf4; color: #166534; font-size: 10px;">${ind}</span>`)
                .join('')}
            </div>
          </div>

          <p style="color: #475569; font-size: 12px; margin-top: 8px; line-height: 1.5;">
            ${(m.traditionalUses || '').substring(0, 110)}...
          </p>

          <div style="margin-top: 6px;">
            <button class="btn btn-sm btn-outline" style="padding: 2px 8px; font-size: 11px;" onclick="MedicinesPage.showMonograph('${m._id || m.name}')">
              📜 View API Shloka & Ingredients &rarr;
            </button>
          </div>
        </div>

        <!-- Pricing & E-Commerce Purchase Actions -->
        <div class="mt-4 pt-3 border-t" style="border-color: #e5e7eb;">
          <div class="flex justify-between items-center mb-3">
            <div>
              <span style="font-size: 11px; color: #94a3b8; text-decoration: line-through;">₹${(m.discountPrice ? m.price : m.price + 40) || 240}</span>
              <strong style="font-size: 20px; color: #1b5e20; margin-left: 4px;">₹${(m.discountPrice || m.price) || 180}</strong>
            </div>
            <span class="badge badge-success" style="font-size: 10px;">SAVE 15%</span>
          </div>

          <div class="grid grid-cols-2 gap-2">
            <button class="btn btn-secondary w-full" style="font-size: 12px; padding: 7px 4px; font-weight: 700;" onclick="MedicinesPage.handleAddToCart('${m._id || m.name}')">
              🛒 Add to Cart
            </button>
            <button class="btn btn-primary w-full" style="font-size: 12px; padding: 7px 4px; font-weight: 700;" onclick="MedicinesPage.handleBuyNow('${m._id || m.name}')">
              ⚡ Buy Now
            </button>
          </div>
        </div>
      </div>
    `
      )
      .join('');
  },

  handleAddToCart(id) {
    const med = this.medicinesList.find((m) => (m._id || m.name) === id);
    if (!med) return;
    Cart.addItem(med, 1);
  },

  handleBuyNow(id) {
    const med = this.medicinesList.find((m) => (m._id || m.name) === id);
    if (!med) return;
    Cart.addItem(med, 1);
    Cart.openCheckoutModal();
  },

  showMonograph(id) {
    const m = this.medicinesList.find((med) => (med._id || med.name) === id);
    if (!m) return;

    const modalArea = document.getElementById('med-modal-area');
    modalArea.innerHTML = `
      <div class="modal-overlay" onclick="if(event.target === this) this.remove()">
        <div class="modal-content" style="max-width: 680px; max-height: 90vh; overflow-y: auto;">
          <div class="flex justify-between items-start mb-4">
            <div>
              <span class="badge badge-warning" style="text-transform: uppercase;">${m.formulationType}</span>
              <h2 style="font-size: 22px; font-weight: 800; color: #1b5e20; margin-top: 4px;">${m.name}</h2>
              <div style="font-size: 13px; color: #b45309; font-weight: 600;">${m.sanskritName || ''} (${m.commonName || ''})</div>
            </div>
            <button class="btn btn-sm btn-outline" onclick="this.closest('.modal-overlay').remove()">✕</button>
          </div>

          <!-- Product Monograph Image -->
          <div style="width: 100%; height: 200px; border-radius: 8px; overflow: hidden; margin-bottom: 16px; background: #f1f5f9; box-shadow: 0 1px 4px rgba(0,0,0,0.06);">
            <img src="${MedicinesPage.getMedImage(m)}" alt="${m.name}" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.src='https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500&auto=format&fit=crop&q=80'" />
          </div>

          <div style="background: #f0fdf4; border-radius: 8px; padding: 12px 16px; margin-bottom: 16px; border: 1px solid #bbf7d0; font-size: 13px;">
            <strong>📜 Classical Ayurvedic Reference:</strong> ${m.classicalReferenceSource || 'Ayurvedic Pharmacopoeia of India (API)'}
          </div>

          <div class="flex flex-col gap-3 font-size-13" style="font-size: 13px; line-height: 1.6; color: #334155;">
            <div>
              <strong style="color: #1e293b;">Key Botanical & Mineral Ingredients:</strong>
              <div class="flex flex-wrap gap-1 mt-1">
                ${m.keyIngredients?.map((ing) => `<span class="badge" style="background: #f1f5f9; color: #334155;">${ing}</span>`).join('')}
              </div>
            </div>

            <div>
              <strong style="color: #1e293b;">Traditional Clinical Uses:</strong>
              <p style="margin-top: 2px;">${m.traditionalUses}</p>
            </div>

            <div>
              <strong style="color: #1e293b;">Standard Classical Dosage:</strong>
              <p style="margin-top: 2px; color: #166534; font-weight: 500;">${m.standardDosageNotes || 'As directed by an Ayurvedic physician.'}</p>
            </div>

            <div style="background: #fffbeb; border-radius: 6px; padding: 12px; border: 1px solid #fde68a;">
              <strong style="color: #92400e;">⚠️ Safety Precautions & Contraindications:</strong>
              <ul style="padding-left: 18px; margin-top: 4px; color: #78350f;">
                ${m.safetyPrecautions?.map((p) => `<li>${p}</li>`).join('') || '<li>Store in a cool dry place away from direct sunlight.</li>'}
                ${m.contraindications?.map((c) => `<li>Contraindicated in: ${c}</li>`).join('') || ''}
              </ul>
            </div>
          </div>

          <div class="flex justify-between items-center mt-6 pt-4 border-t" style="border-color: #e5e7eb;">
            <strong style="font-size: 20px; color: #1b5e20;">₹${(m.discountPrice || m.price) || 180}</strong>
            <div class="flex gap-2">
              <button class="btn btn-secondary" onclick="MedicinesPage.handleAddToCart('${m._id || m.name}'); this.closest('.modal-overlay').remove();">
                🛒 Add to Cart
              </button>
              <button class="btn btn-primary" onclick="MedicinesPage.handleBuyNow('${m._id || m.name}'); this.closest('.modal-overlay').remove();">
                ⚡ Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  },
};
