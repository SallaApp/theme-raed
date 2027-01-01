/******/ (() => { // webpackBootstrap
/******/ 	"use strict";

;// ./src/assets/js/base-page.js
class BasePage {
  constructor() {}
  onReady() {
    //
  }
  registerEvents() {
    //
  }

  /**
   * To avoid loading unwanted classes, unless it's wanted page
   * @param {null|string[]} allowedPages
   * @return {*}
   */
  initiate(allowedPages) {
    if (allowedPages && !allowedPages.includes(salla.config.get('page.slug'))) {
      return app.log(`The Class For (${allowedPages.join(',')}) Skipped.`);
    }
    this.onReady();
    this.registerEvents();
    app.log(`The Class For (${allowedPages?.join(',') || '*'}) Loaded🎉`);
  }
}

/**
 * Because we merged multi classes into one file, there is no need to initiate all of them
 */
BasePage.initiateWhenReady = function (allowedPages = null) {
  if (window.app?.status === 'ready') {
    new this().initiate(allowedPages);
  } else {
    document.addEventListener('theme::ready', () => new this().initiate(allowedPages));
  }
};
/* harmony default export */ const base_page = (BasePage);
;// ./src/assets/js/partials/validate-product-options.js
/**
 * Validates product options for items in the cart.
 */
function validateProductOptions() {
  const cartItems = document.querySelectorAll('.main-content form:not(.cart-options form)');
  if (!cartItems.length) return;
  cartItems.forEach(item => {
    const itemId = getItemId(item);
    const productOptions = item.querySelector('salla-product-options');
    const quantityComponent = item.querySelector('salla-quantity-input');
    if (quantityComponent) {
      observeQuantityChanges(quantityComponent, itemId, item);
    }

    // Listen for product options changes
    if (productOptions) {
      productOptions.addEventListener('changed', e => {
        setTimeout(() => {
          if (!item.reportValidity() || e.detail?.event?.type == 'added') return;
          if (Number(itemId) === Number(e.detail?.productId)) {
            appendLoadingOverlay(e.detail?.productId);
          }
        }, 100);
      });
    }
  });

  // Event handlers for cart updates
  salla.cart.event.onItemUpdated((_data, id) => {
    removeLoadingOverlay(id);
  });
  salla.cart.event.onItemUpdatedFailed((_data, itemId) => {
    handleCartUpdateFailure(itemId, cartItems);
  });
}

/**
 * Observes changes in quantity input for a specific cart item.
 */
function observeQuantityChanges(quantityComponent, itemId, item) {
  const observer = new MutationObserver(() => {
    const quantityInput = quantityComponent.querySelector('input[name="quantity"]');
    if (quantityInput) {
      observer.disconnect(); // Stop observing once input is found
      quantityInput.addEventListener('change', e => {
        if (!item.reportValidity()) return;
        if (Number(itemId) === Number(e.detail?.productId)) {
          appendLoadingOverlay(e.detail?.productId);
        }
      });
    }
  });
  observer.observe(quantityComponent, {
    childList: true,
    subtree: true
  });
}

/**
 * Handles cart update failures by restoring the item state.
 */
function handleCartUpdateFailure(itemId, cartItems) {
  return salla.api.cart.getCurrentCartId(false, "salla-product-options").then(cartId => salla.cart.details(cartId, ['options'])).then(({
    data: {
      cart: cartDetails
    }
  }) => {
    const currentProduct = cartDetails.items.find(item => Number(item.id) === Number(itemId));
    if (!currentProduct) throw new Error(`Product with ID ${itemId} not found in cart details.`);
    updateCartItemState(cartItems, currentProduct);
  }).then(() => removeLoadingOverlay()).catch(error => {
    console.error("Error restoring cart item state:", error);
    removeLoadingOverlay();
  });
}

/**
 * Updates the UI for a specific cart item based on its current state.
 */
function updateCartItemState(cartItems, currentProduct) {
  cartItems.forEach(item => {
    const ID = getItemId(item);
    if (Number(currentProduct.id) === Number(ID)) {
      const productOptions = item.querySelector('salla-product-options');
      const quantityInput = item.querySelector('salla-quantity-input');
      if (productOptions) productOptions.setOptionsData(currentProduct.options, false);
      if (quantityInput) quantityInput.setValue(currentProduct.quantity, false);
    }
  });
}

/**
 * Appends a loading overlay to the cart item with the given ID.
 */
function appendLoadingOverlay(itemId) {
  if (!itemId) return;
  const parentElement = document.querySelector(`#item-${itemId} .cart-item`);
  if (parentElement) {
    // Remove any existing overlay first to prevent stacking
    const existingOverlay = parentElement.querySelector('.loading-overlay');
    if (existingOverlay) {
      existingOverlay.remove();
    }
    const loadingOverlay = createLoadingOverlay();
    parentElement.appendChild(loadingOverlay);
  }
}

/**
 * Removes the loading overlay from a specific cart item or all items if no ID is provided.
 */
function removeLoadingOverlay(itemId) {
  const targetItems = itemId ? [document.querySelector(`.main-content form:not(.cart-options form)#item-${itemId} .cart-item`)] : document.querySelectorAll('.main-content form:not(.cart-options form) .cart-item');
  targetItems.forEach(item => {
    const loadingOverlay = item?.querySelector('.loading-overlay');
    if (loadingOverlay) {
      setTimeout(() => loadingOverlay.remove(), 0);
    }
  });
}

/**
 * Creates a loading overlay element.
 */
function createLoadingOverlay() {
  const overlay = document.createElement('div');
  overlay.classList.add('loading-overlay', 'absolute', 'inset-0', 'z-50', 'flex', 'justify-center', 'items-center');
  const background = document.createElement('div');
  background.classList.add('absolute', 'inset-0', 'bg-white', 'opacity-40');
  const loader = document.createElement('div');
  loader.innerHTML = '<salla-loading size="32"></salla-loading>';
  loader.classList.add('relative', 'z-10');
  overlay.appendChild(background);
  overlay.appendChild(loader);
  return overlay;
}

/**
 * Extracts the item ID from a cart item element.
 */
function getItemId(item) {
  return item.querySelector('input[type="hidden"][name="id"]')?.value;
}
;// ./src/assets/js/cart.js


class Cart extends base_page {
  onReady() {
    // keep update the dom base in the events
    salla.event.cart.onUpdated(data => this.updateCartPageInfo(data));
    app.watchElements({
      freeShipping: '#free-shipping',
      freeShippingBar: '#free-shipping-bar',
      freeShippingMsg: '#free-shipping-msg',
      freeShipApplied: '#free-shipping-applied',
      cartGifting: '#cart-gifting',
      sallaGifting: '#salla-gifting'
    });
    this.initSubmitCart();
    validateProductOptions();
  }
  initSubmitCart() {
    let submitBtn = document.querySelector('#cart-submit');
    if (!submitBtn) {
      return;
    }
    app.onClick(submitBtn, event => {
      let cartForms = document.querySelectorAll('form[id^="item-"]');
      let isValid = true;
      cartForms.forEach(form => {
        isValid = isValid && form.reportValidity();
        if (!isValid) {
          event.preventDefault();
          salla.notify.error(salla.lang.get('common.messages.required_fields'));
          return;
        }
      });
      if (isValid) {
        /** @type HTMLSallaButtonElement */
        let btn = event.currentTarget;

        // Keep loading state (also disables the button) until the page redirects.
        const keepLoading = new MutationObserver(() => {
          if (!btn.hasAttribute('loading')) {
            btn.setAttribute('loading', '');
          }
        });
        // Release it if we won't redirect (guest gets a login modal, or submit fails),
        // so the spinner never gets stuck.
        const stopLoading = () => {
          keepLoading.disconnect();
          btn.stop();
        };
        salla.event.once('login::open', stopLoading);
        salla.event.once('cart::submit.failed', stopLoading);
        btn.load();
        keepLoading.observe(btn, {
          attributes: true,
          attributeFilter: ['loading']
        });
        salla.cart.submit();
      }
    });
  }
  updateCartOptions(options) {
    if (!options || !options.length) return;
    const arrayTwoId = options.map(item => item.id);
    document.querySelectorAll('.cart-options form')?.forEach(form => {
      if (!arrayTwoId.includes(form.id.value)) {
        form.remove();
      }
    });
  }

  /**
   * @param {import("@salla.sa/twilight/types/api/cart").CartSummary} cartData
   */
  updateCartPageInfo(cartData) {
    //if item deleted & there is no more items, just reload the page
    if (!cartData.count) {
      // clear cart options from the dom before page reload
      document.querySelector('.cart-options')?.remove();
      return window.location.reload();
    }
    // toggle physical gifting depned on giftable flag
    app.toggleElementClassIf(app.cartGifting, 'active', 'hidden', () => cartData?.gift?.enabled);
    // Use toggleAttribute to handle the `physical-products` attribute
    app.sallaGifting?.toggleAttribute('physical-products', cartData?.gift?.type === 'physical');
    app.sallaGifting?.toggleAttribute('digital-products', cartData?.gift?.type === 'digital');

    // update the dom for cart options
    this.updateCartOptions(cartData?.options);
    // update each item data
    cartData.items?.forEach(item => this.updateItemInfo(item));

    // Summary totals (subtotal, discount, shipping, tax, options) are owned by
    // <salla-cart-summary-card> now; the theme only manages the free-shipping bar.
    app.toggleElementClassIf(app.freeShipping, 'has_free', 'hidden', () => !!cartData.free_shipping_bar);
    if (!cartData.free_shipping_bar) {
      return;
    }
    let isFree = cartData.free_shipping_bar.has_free_shipping;
    app.toggleElementClassIf(app.freeShippingBar, 'active', 'hidden', () => !isFree).toggleElementClassIf(app.freeShipApplied, 'active', 'hidden', () => isFree);
    app.freeShippingMsg.innerHTML = isFree ? salla.lang.get('pages.cart.has_free_shipping') : salla.lang.get('pages.cart.free_shipping_alert', {
      amount: salla.money(cartData.free_shipping_bar.remaining)
    });
    app.freeShippingBar.children[0].style.width = cartData.free_shipping_bar.percent + '%';
  }

  /**
   * @param {import("@salla.sa/twilight/types/api/cart").CartItem} item
   */
  updateItemInfo(item) {
    // lets get the elements for this item
    let cartItem = document.querySelector('#item-' + item.id);
    if (!cartItem) {
      salla.log(`Can't get the cart item dom for ${item.id}!`);
      return;
    }
    let totalElement = cartItem.querySelector('.item-total'),
      priceElement = cartItem.querySelector('.item-price'),
      regularPriceElement = cartItem.querySelector('.item-regular-price'),
      itemOriginalPrice = cartItem.querySelector('.item-original-price'),
      weightRow = cartItem.querySelector('.item-weight-row'),
      weightElement = cartItem.querySelector('.item-weight'),
      offerElement = cartItem.querySelector('.offer-name'),
      oldOffers = cartItem.querySelector('.old-offers'),
      freeRibbon = cartItem.querySelector('.free-ribbon'),
      offerIconElement = cartItem.querySelector('.offer-icon'),
      hasSpecialPrice = item.offer || item.special_price > 0,
      hasSalePrice = item.is_on_sale,
      newOffersActive = item.detailed_offers?.length > 0;
    let item_total = item.detailed_offers?.length > 0 ? item.total_special_price : item.total;
    let total = salla.money(item_total);
    if (total !== totalElement.innerHTML) {
      totalElement.innerHTML = total;
      // app.anime(totalElement, { scale: [.88, 1] });
    }
    app.toggleElementClassIf([offerElement, oldOffers], 'offer-applied', 'hidden', () => hasSpecialPrice && !newOffersActive).toggleElementClassIf([regularPriceElement, offerIconElement], 'offer-applied', 'hidden', () => hasSpecialPrice).toggleElementClassIf([itemOriginalPrice], 'offer-applied', 'hidden', () => hasSalePrice).toggleElementClassIf(priceElement, 'text-red-400', 'text-sm text-gray-400', () => hasSpecialPrice)
    // Keep this condition in sync with cart.twig — the ribbon marks an item made
    // free by an offer, not any item that happens to cost 0 (e.g. request-a-quote
    // products). Dropping `has_discount` here regressed #789 once already.
    .toggleElementClassIf(freeRibbon, 'active', 'hidden', () => item.price == 0 && item.has_discount);
    priceElement.innerHTML = salla.money(item.price);
    if (weightElement) {
      weightElement.innerHTML = item.weight_label || '';
    }
    app.toggleElementClassIf(weightRow, 'has-weight', 'hidden', () => !!item.weight_label);

    // Update original price when item is on sale
    if (hasSalePrice) {
      itemOriginalPrice.innerHTML = salla.money(item.original_price);
    }
    if (!hasSpecialPrice) {
      return;
    }
    if (!newOffersActive) {
      offerElement.innerHTML = item.offer.names;
    }
    regularPriceElement.innerHTML = salla.money(item.product_price);
  }
}
Cart.initiateWhenReady(['cart']);
/******/ })()
;