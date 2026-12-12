// Cart page — line items, fulfilment, payment preference, WhatsApp checkout.
import { cart } from '../store.js';
import { getProduct } from '../products.js';
import { getLang } from '../i18n.js';
import { L, tr, esc, icon, fmtPrice, productTile, waLink, toast, WA_DISPLAY } from '../ui.js';

const S = {
  en: {
    title: 'Your Cart',
    kicker: 'Checkout via WhatsApp',
    sub: 'Review your items, choose pickup or delivery, and send the order to our team on WhatsApp. We confirm availability and the total within minutes.',
    emptyTitle: 'Your cart is empty',
    emptySub: 'Original gaming gear, smartphones and accessories are waiting on our shelves.',
    startShopping: 'Start shopping',
    item: 'item', items: 'items',
    remove: 'Remove',
    qty: 'Quantity',
    decrease: 'Decrease quantity', increase: 'Increase quantity',
    each: 'each',
    fulfilment: 'Fulfilment',
    pickup: 'In-Store Pickup (Sidon)',
    pickupSub: 'Ready at the counter, Houssam El Deen, Rafic Hariri St',
    delivery: 'Sidon Local Delivery',
    deliverySub: 'Delivered to your door within Sidon',
    address: 'Delivery address',
    addressPh: 'Street, building, floor, nearby landmark',
    payment: 'Payment preference',
    payCard: 'Card', payNfc: 'NFC Mobile Pay', payCash: 'Cash / Check',
    details: 'Your details',
    name: 'Full name', namePh: 'e.g. Ahmad Khalil',
    phone: 'Phone (WhatsApp)', phonePh: 'e.g. 70 123 456',
    notes: 'Notes (optional)', notesPh: 'Colour preference, best time to call…',
    summary: 'Order summary',
    subtotal: 'Subtotal',
    deliveryFee: 'Delivery fee',
    confirmed: 'Confirmed on WhatsApp',
    free: 'Free',
    total: 'Estimated total',
    send: 'Send Order on WhatsApp',
    sendNote: 'Opens WhatsApp with your full order ready to send to',
    sent: 'Your order is ready in WhatsApp. Just press send!',
    required: 'Please fill in this field.',
    clear: 'Clear cart',
    keepShopping: 'Continue shopping',
    // WhatsApp message
    mHello: "Hi Pigo Megastore! I'd like to place an order:",
    mSubtotal: 'Subtotal', mFulfil: 'Fulfilment', mAddress: 'Address', mFee: 'Delivery fee', mFeeVal: 'to be confirmed on WhatsApp',
    mPay: 'Payment', mName: 'Name', mPhone: 'Phone', mNotes: 'Notes', mThanks: 'Thank you!',
    secure: 'No payment is taken online. You pay in store or on delivery.',
  },
  ar: {
    title: 'سلة المشتريات',
    kicker: 'إتمام الطلب عبر واتساب',
    sub: 'راجع منتجاتك، اختر الاستلام من المتجر أو التوصيل، وأرسل الطلب لفريقنا عبر واتساب. نؤكد التوفر والمبلغ الإجمالي خلال دقائق.',
    emptyTitle: 'سلتك فارغة',
    emptySub: 'معدات الألعاب الأصلية والهواتف الذكية والإكسسوارات بانتظارك على رفوفنا.',
    startShopping: 'ابدأ التسوق',
    item: 'منتج', items: 'منتجات',
    remove: 'إزالة',
    qty: 'الكمية',
    decrease: 'إنقاص الكمية', increase: 'زيادة الكمية',
    each: 'للقطعة',
    fulfilment: 'طريقة الاستلام',
    pickup: 'استلام من المتجر (صيدا)',
    pickupSub: 'جاهز عند الكاونتر، حسام الدين، شارع رفيق الحريري',
    delivery: 'توصيل ضمن صيدا',
    deliverySub: 'نوصل طلبك إلى باب منزلك داخل صيدا',
    address: 'عنوان التوصيل',
    addressPh: 'الشارع، المبنى، الطابق، أقرب معلم',
    payment: 'طريقة الدفع المفضلة',
    payCard: 'بطاقة مصرفية', payNfc: 'الدفع اللاتلامسي (NFC)', payCash: 'نقداً / شيك',
    details: 'معلوماتك',
    name: 'الاسم الكامل', namePh: 'مثال: أحمد خليل',
    phone: 'رقم الهاتف (واتساب)', phonePh: 'مثال: 70 123 456',
    notes: 'ملاحظات (اختياري)', notesPh: 'اللون المفضل، أفضل وقت للاتصال…',
    summary: 'ملخص الطلب',
    subtotal: 'المجموع الفرعي',
    deliveryFee: 'رسوم التوصيل',
    confirmed: 'تُحدَّد عبر واتساب',
    free: 'مجاناً',
    total: 'المجموع التقديري',
    send: 'أرسل الطلب عبر واتساب',
    sendNote: 'يفتح واتساب مع طلبك كاملاً جاهزاً للإرسال إلى',
    sent: 'طلبك جاهز في واتساب. اضغط إرسال فقط!',
    required: 'يرجى تعبئة هذا الحقل.',
    clear: 'إفراغ السلة',
    keepShopping: 'متابعة التسوق',
    mHello: 'مرحباً بيغو ميغاستور! أود تقديم طلب:',
    mSubtotal: 'المجموع الفرعي', mFulfil: 'طريقة الاستلام', mAddress: 'العنوان', mFee: 'رسوم التوصيل', mFeeVal: 'تُحدَّد عبر واتساب',
    mPay: 'طريقة الدفع', mName: 'الاسم', mPhone: 'الهاتف', mNotes: 'ملاحظات', mThanks: 'شكراً لكم!',
    secure: 'لا يتم الدفع عبر الإنترنت. تدفع في المتجر أو عند التوصيل.',
  },
};

// Form state survives re-renders (language switch) and reloads.
const FORM_KEY = 'pigo-checkout';
let form = { fulfil: 'pickup', pay: 'card', name: '', phone: '', address: '', notes: '' };
try { Object.assign(form, JSON.parse(localStorage.getItem(FORM_KEY) || '{}')); } catch (e) { /* ignore */ }
const saveForm = () => { try { localStorage.setItem(FORM_KEY, JSON.stringify(form)); } catch (e) { /* ignore */ } };

function resolved() {
  return cart.lines().map((l) => ({ ...l, p: getProduct(l.id) })).filter((l) => l.p);
}
const subtotal = (lines) => lines.reduce((s, l) => s + l.p.price * l.qty, 0);

function linesHTML(lines) {
  return lines.map(({ p, qty }) => `
    <li class="cline" data-id="${esc(p.id)}">
      <a class="cline-media" href="#/product/${encodeURIComponent(p.id)}" tabindex="-1" aria-hidden="true">${productTile(p, 'thumb')}</a>
      <div class="cline-info">
        <a class="cline-name" href="#/product/${encodeURIComponent(p.id)}">${esc(tr(p.name))}</a>
        <span class="cline-ed">${esc(tr(p.edition))}</span>
        <span class="cline-unit"><span dir="ltr">${fmtPrice(p.price)}</span> ${L(S, 'each')}</span>
      </div>
      <div class="qty" role="group" aria-label="${esc(L(S, 'qty'))}">
        <button type="button" data-dec aria-label="${esc(L(S, 'decrease'))}">${icon('minus')}</button>
        <output aria-live="polite">${qty}</output>
        <button type="button" data-inc aria-label="${esc(L(S, 'increase'))}">${icon('plus')}</button>
      </div>
      <strong class="cline-total" dir="ltr">${fmtPrice(p.price * qty)}</strong>
      <button type="button" class="cline-remove" data-remove aria-label="${esc(L(S, 'remove'))}: ${esc(tr(p.name))}">${icon('trash')}</button>
    </li>`).join('');
}

function summaryHTML(lines) {
  const n = lines.reduce((s, l) => s + l.qty, 0);
  const sub = subtotal(lines);
  const delivery = form.fulfil === 'delivery';
  return `
    <h2>${L(S, 'summary')}</h2>
    <dl>
      <div><dt>${L(S, 'subtotal')} <small>(${n} ${n === 1 ? L(S, 'item') : L(S, 'items')})</small></dt><dd dir="ltr">${fmtPrice(sub)}</dd></div>
      <div><dt>${L(S, 'deliveryFee')}</dt><dd class="muted">${delivery ? L(S, 'confirmed') : L(S, 'free')}</dd></div>
      <div class="sum-total"><dt>${L(S, 'total')}</dt><dd dir="ltr">${fmtPrice(sub)}${delivery ? ' +' : ''}</dd></div>
    </dl>`;
}

function radioCard(name, value, label, sub, ic) {
  const checked = form[name] === value;
  return `<label class="rcard${checked ? ' checked' : ''}">
    <input type="radio" name="${name}" value="${value}" ${checked ? 'checked' : ''} />
    <span class="rcard-ico">${icon(ic)}</span>
    <span class="rcard-txt"><strong>${esc(label)}</strong>${sub ? `<small>${esc(sub)}</small>` : ''}</span>
    <span class="rcard-dot" aria-hidden="true"></span>
  </label>`;
}

function emptyHTML() {
  return `<section class="section cart-page">
    <div class="container">
      <div class="cart-empty glass" data-reveal>
        <div class="cart-empty-ico">${icon('cart')}</div>
        <h1>${L(S, 'emptyTitle')}</h1>
        <p>${L(S, 'emptySub')}</p>
        <a class="btn btn-red" href="#/category/all">${L(S, 'startShopping')} ${icon('arrow')}</a>
      </div>
    </div>
  </section>`;
}

function buildMessage(lines) {
  const fulfilLabel = form.fulfil === 'delivery' ? L(S, 'delivery') : L(S, 'pickup');
  const payLabel = { card: L(S, 'payCard'), nfc: L(S, 'payNfc'), cash: L(S, 'payCash') }[form.pay];
  const out = [L(S, 'mHello'), ''];
  lines.forEach(({ p, qty }, i) => out.push(`${i + 1}. ${tr(p.name)} × ${qty} — ${fmtPrice(p.price * qty)}`));
  out.push('', `${L(S, 'mSubtotal')}: ${fmtPrice(subtotal(lines))}`, `${L(S, 'mFulfil')}: ${fulfilLabel}`);
  if (form.fulfil === 'delivery') {
    out.push(`${L(S, 'mAddress')}: ${form.address.trim()}`, `${L(S, 'mFee')}: ${L(S, 'mFeeVal')}`);
  }
  out.push(`${L(S, 'mPay')}: ${payLabel}`, `${L(S, 'mName')}: ${form.name.trim()}`, `${L(S, 'mPhone')}: ${form.phone.trim()}`);
  if (form.notes.trim()) out.push(`${L(S, 'mNotes')}: ${form.notes.trim()}`);
  out.push('', L(S, 'mThanks'));
  return out.join('\n');
}

export default {
  title: () => L(S, 'title'),

  render() {
    const lines = resolved();
    if (!lines.length) return emptyHTML();
    const delivery = form.fulfil === 'delivery';
    return `<section class="section cart-page">
      <div class="container">
        <header class="cart-head" data-reveal>
          <span class="kicker"><b></b>${L(S, 'kicker')}</span>
          <h1>${L(S, 'title')}</h1>
          <p>${L(S, 'sub')}</p>
        </header>
        <div class="cart-layout">
          <div class="cart-main">
            <div class="glass cart-panel" data-reveal>
              <ul class="clines" id="cartLines">${linesHTML(lines)}</ul>
              <div class="cart-panel-foot">
                <a class="link-btn" href="#/category/all">${icon('arrow')}<span>${L(S, 'keepShopping')}</span></a>
                <button type="button" class="link-btn" id="clearCart">${icon('trash')}<span>${L(S, 'clear')}</span></button>
              </div>
            </div>

            <form class="checkout" id="checkout" novalidate>
              <fieldset class="glass cart-panel" data-reveal>
                <legend><span class="step-n">1</span>${L(S, 'fulfilment')}</legend>
                <div class="rgrid">
                  ${radioCard('fulfil', 'pickup', L(S, 'pickup'), L(S, 'pickupSub'), 'store')}
                  ${radioCard('fulfil', 'delivery', L(S, 'delivery'), L(S, 'deliverySub'), 'truck')}
                </div>
                <div class="field address-field" id="addressField" ${delivery ? '' : 'hidden'}>
                  <label for="f-address">${L(S, 'address')} *</label>
                  <input class="input" id="f-address" name="address" autocomplete="street-address" placeholder="${esc(L(S, 'addressPh'))}" value="${esc(form.address)}" />
                  <small class="hint">${icon('truck')} ${L(S, 'deliveryFee')}: ${L(S, 'confirmed')}</small>
                </div>
              </fieldset>

              <fieldset class="glass cart-panel" data-reveal>
                <legend><span class="step-n">2</span>${L(S, 'payment')}</legend>
                <div class="rgrid rgrid--3">
                  ${radioCard('pay', 'card', L(S, 'payCard'), '', 'card')}
                  ${radioCard('pay', 'nfc', L(S, 'payNfc'), 'Apple Pay · Google Pay', 'nfc')}
                  ${radioCard('pay', 'cash', L(S, 'payCash'), '', 'cash')}
                </div>
              </fieldset>

              <fieldset class="glass cart-panel" data-reveal>
                <legend><span class="step-n">3</span>${L(S, 'details')}</legend>
                <div class="fgrid">
                  <div class="field"><label for="f-name">${L(S, 'name')} *</label>
                    <input class="input" id="f-name" name="name" autocomplete="name" required placeholder="${esc(L(S, 'namePh'))}" value="${esc(form.name)}" /></div>
                  <div class="field"><label for="f-phone">${L(S, 'phone')} *</label>
                    <input class="input" id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" required placeholder="${esc(L(S, 'phonePh'))}" value="${esc(form.phone)}" /></div>
                  <div class="field field--full"><label for="f-notes">${L(S, 'notes')}</label>
                    <textarea class="input" id="f-notes" name="notes" rows="3" placeholder="${esc(L(S, 'notesPh'))}">${esc(form.notes)}</textarea></div>
                </div>
              </fieldset>
            </form>
          </div>

          <aside class="cart-aside">
            <div class="glass cart-summary" data-reveal>
              <div id="cartSummary">${summaryHTML(lines)}</div>
              <button type="submit" form="checkout" class="btn btn-wa btn-block btn-send">${icon('whatsapp')}<span>${L(S, 'send')}</span></button>
              <p class="send-note">${L(S, 'sendNote')} <span dir="ltr">+961 ${WA_DISPLAY}</span></p>
              <p class="secure">${icon('shield')}<span>${L(S, 'secure')}</span></p>
            </div>
          </aside>
        </div>
      </div>
      <div class="cart-mbar" id="cartMbar">
        <div><small>${L(S, 'total')}</small><strong dir="ltr" id="mbarTotal">${fmtPrice(subtotal(lines))}${delivery ? ' +' : ''}</strong></div>
        <button type="submit" form="checkout" class="btn btn-wa">${icon('whatsapp')}<span>${L(S, 'send')}</span></button>
      </div>
    </section>`;
  },

  mount(root) {
    const refresh = () => {
      const lines = resolved();
      if (!lines.length) {
        root.innerHTML = emptyHTML();
        root.querySelectorAll('[data-reveal]').forEach((e) => e.classList.add('in'));
        return;
      }
      const ul = root.querySelector('#cartLines');
      const sum = root.querySelector('#cartSummary');
      if (ul) ul.innerHTML = linesHTML(lines);
      if (sum) sum.innerHTML = summaryHTML(lines);
      syncBar(lines);
    };
    const syncBar = (lines = resolved()) => {
      const mt = root.querySelector('#mbarTotal');
      if (mt) mt.textContent = fmtPrice(subtotal(lines)) + (form.fulfil === 'delivery' ? ' +' : '');
    };
    document.body.classList.add('on-cart');
    const unsub = cart.subscribe(refresh);

    const onClick = (e) => {
      const li = e.target.closest('.cline');
      if (li) {
        const id = li.dataset.id;
        const line = cart.lines().find((l) => l.id === id);
        if (e.target.closest('[data-inc]') && line) cart.setQty(id, Math.min(10, line.qty + 1));
        else if (e.target.closest('[data-dec]') && line) cart.setQty(id, line.qty - 1);
        else if (e.target.closest('[data-remove]')) cart.remove(id);
        return;
      }
      if (e.target.closest('#clearCart')) cart.clear();
    };

    const onChange = (e) => {
      const el = e.target;
      if (!el.name || !(el.name in form)) return;
      form[el.name] = el.value;
      saveForm();
      if (el.type === 'radio') {
        root.querySelectorAll(`input[name="${el.name}"]`).forEach((r) => r.closest('.rcard')?.classList.toggle('checked', r.checked));
        if (el.name === 'fulfil') {
          const af = root.querySelector('#addressField');
          if (af) af.hidden = el.value !== 'delivery';
          const sum = root.querySelector('#cartSummary');
          if (sum) sum.innerHTML = summaryHTML(resolved());
          syncBar();
        }
      }
      if (el.classList.contains('invalid') && el.value.trim()) clearError(el);
    };

    const setError = (el) => {
      el.classList.add('invalid');
      el.setAttribute('aria-invalid', 'true');
      if (!el.nextElementSibling?.classList?.contains('err')) el.insertAdjacentHTML('afterend', `<small class="err" role="alert">${L(S, 'required')}</small>`);
    };
    const clearError = (el) => {
      el.classList.remove('invalid');
      el.removeAttribute('aria-invalid');
      if (el.nextElementSibling?.classList?.contains('err')) el.nextElementSibling.remove();
    };

    const onSubmit = (e) => {
      e.preventDefault();
      const lines = resolved();
      if (!lines.length) return;
      const need = ['name', 'phone'].concat(form.fulfil === 'delivery' ? ['address'] : []);
      let first = null;
      need.forEach((n) => {
        const el = root.querySelector(`[name="${n}"]`);
        if (!el) return;
        if (!el.value.trim()) { setError(el); first = first || el; } else clearError(el);
      });
      if (first) { first.focus(); first.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
      window.open(waLink(buildMessage(lines)), '_blank', 'noopener');
      toast(L(S, 'sent'));
    };

    root.addEventListener('click', onClick);
    root.addEventListener('input', onChange);
    root.addEventListener('change', onChange);
    root.addEventListener('submit', onSubmit);
    return () => {
      document.body.classList.remove('on-cart');
      unsub();
      root.removeEventListener('click', onClick);
      root.removeEventListener('input', onChange);
      root.removeEventListener('change', onChange);
      root.removeEventListener('submit', onSubmit);
    };
  },
};

// Exposed for QA scripts.
export const _buildMessage = () => buildMessage(resolved());
export const _lang = getLang;
