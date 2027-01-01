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
;// ./src/assets/js/order.js

class Order extends base_page {
  onReady() {
    app.onClick('salla-button#btn-reorder', ({
      currentTarget: btn
    }) => btn.load().then(() => salla.order.createCartFromOrder()).then(() => btn.stop()).then(() => app.element('#reorder-modal').hide()));
    app.onClick('salla-button#confirm-cancel', ({
      currentTarget: btn
    }) => btn.load().then(() => salla.order.cancel()).then(() => btn.stop() && app.element('#modal-order-cancel').hide()).then(() => window.location.reload()).catch(() => btn.stop() && app.element('#modal-order-cancel').hide()));
  }
}
Order.initiateWhenReady(['customer.orders.single']);
/******/ })()
;