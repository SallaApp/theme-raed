import 'lite-youtube-embed';
import BasePage from './base-page';
import Fslightbox from 'fslightbox';
window.fslightbox = Fslightbox;
import { zoom } from './partials/image-zoom';

class Product extends BasePage {
    onReady() {
        app.watchElements({
            totalPrice: '.total-price',
            productWeight: '.product-weight',
            beforePrice: '.before-price',
            productSku: '.product-sku',
            productBarcode: '.product-barcode',
        });

        this.initProductOptionValidations();
        this.initNativeGallery();

        if(imageZoom){
            // call the function when the page is ready
            this.initImagesZooming();
            // listen to screen resizing
            window.addEventListener('resize', () => this.initImagesZooming());
        }
    }

    initProductOptionValidations() {
      const form = document.querySelector('.product-form');
      if (!form) return;

      let requestVersion = 0;
      const invalidatePrice = () => {
        const version = ++requestVersion;
        this.setPriceVisibility(false);
        app.element('.out-of-stock').classList.add('hidden');
        return version;
      };

      // Text edits happen before change. Clear stale results now and quote only on change.
      form.addEventListener('input', invalidatePrice);
      form.addEventListener('change', async () => {
        const version = invalidatePrice();

        // Reading validity avoids moving focus to the first unanswered option.
        const isComplete = Array.from(form.elements).every(el => !el.willValidate || el.validity.valid);
        if (!isComplete) return;

        try {
          const response = await salla.product.getPrice(new FormData(form));
          if (version === requestVersion) this.renderSelectedPrice(response);
        } catch {
          if (version === requestVersion) this.renderPriceUnavailable();
        }
      });
    }

    initNativeGallery() {
        const slider = document.querySelector('salla-slider.details-slider');
        const images = JSON.parse(slider?.dataset.images || '[]');
        if (!images.length) return;
        // capture phase: fslightbox binds via anchor.onclick, stopPropagation keeps it from firing
        slider.addEventListener('click', (event) => {
            const link = event.target.closest('a[data-fslightbox]');
            // swiper sets allowClick=false for the click that ends a swipe-drag
            if (!link || slider.querySelector('.swiper')?.swiper?.allowClick === false) return;
            if (!salla.mobile?.openGallery?.(images, images[+link.dataset.slidIndex])) return;
            event.preventDefault();
            event.stopPropagation();
        }, { capture: true });
    }

    initImagesZooming() {
      // skip if the screen is not desktop or if glass magnifier
      // is already crated for the image before
      const imageZoom = document.querySelector('.image-slider .magnify-wrapper.swiper-slide-active .img-magnifier-glass');
      if (window.innerWidth  < 1024 || imageZoom) return;
      setTimeout(() => {
          // set delay after the resizing is done, start creating the glass
          // to create the glass in the proper position
          const image = document.querySelector('.image-slider .swiper-slide-active img');
          zoom(image?.id, 2);
      }, 250);
  

      document.querySelector('salla-slider.details-slider').addEventListener('slideChange', (e) => {
          // set delay till the active class is ready
          setTimeout(() => {
              const imageZoom = document.querySelector('.image-slider .swiper-slide-active .img-magnifier-glass');
    
              // if the zoom glass is already created skip
              if (window.innerWidth  < 1024 || imageZoom) return;
              const image = document.querySelector('.image-slider .magnify-wrapper.swiper-slide-active img');
              zoom(image?.id, 2);
          }, 250)
      })
    }

    /**
     * Identifier rows (SKU / barcode) follow the selected variant. An empty value hides the whole
     * row instead of leaving a labelled empty one, and a value shows it again - the parent product
     * may have none while a variant does. `undefined` means the endpoint didn't send the field at
     * all, so the row keeps whatever it is already showing.
     *
     * textContent, not innerHTML: identifiers are merchant-supplied and render as plain text
     * exactly as recorded, so there is nothing to parse as markup.
     */
    updateIdentifier(elements, wrapperSelector, value) {
        if (value === undefined) return;

        elements?.forEach((el) => {el.textContent = value || ''});
        document.querySelectorAll(wrapperSelector).forEach((el) => el.classList.toggle('hidden', !value));
    }

    setPriceVisibility(visible) {
      document.querySelectorAll('.price-wrapper').forEach(el => el.classList.toggle('hidden', !visible));
    }

    renderPriceUnavailable() {
      this.setPriceVisibility(false);
      const outOfStock = app.element('.out-of-stock');
      outOfStock.classList.remove('hidden');
      outOfStock.classList.remove('scale-pulse');
      void outOfStock.offsetWidth; // trigger reflow
      outOfStock.classList.add('scale-pulse');
    }

    renderSelectedPrice(res) {
      app.element('.out-of-stock').classList.add('hidden')
      this.setPriceVisibility(true);

      let data = res.data,
          is_on_sale = data.has_sale_price && data.regular_price > data.price;

      document.querySelectorAll('.starting-price-title').forEach(el => el.classList.add('hidden'));

      app.productWeight.forEach((el) => {el.innerHTML = data.weight || ''});
      app.totalPrice.forEach((el) => {el.innerHTML = salla.money(data.price)});
      app.beforePrice.forEach((el) => {el.innerHTML = salla.money(data.regular_price)});
      this.updateIdentifier(app.productSku, '.product-sku-wrapper', data.sku);
      this.updateIdentifier(app.productBarcode, '.product-barcode-wrapper', data.barcode);

      app.toggleClassIf('.price_is_on_sale','showed','hidden', ()=> is_on_sale)
      app.toggleClassIf('.starting-or-normal-price','hidden','showed', ()=> is_on_sale)

      document.querySelectorAll('.total-price, .product-weight').forEach(el => {
        el.classList.remove('scale-pulse');
        void el.offsetWidth; // trigger reflow
        el.classList.add('scale-pulse');
      });
    }

    registerEvents() {
      app.onClick('#btn-show-more', e => app.all('#more-content', div => {
        e.target.classList.add('is-expanded');
        div.style = `max-height:${div.scrollHeight}px`;
      }) || e.target.remove());
    }
}

Product.initiateWhenReady(['product.single']);
