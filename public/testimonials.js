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
;// ./src/assets/js/testimonials.js

class Testimonials extends base_page {
  onReady() {
    let commentsList = app.element('salla-comments');
    let urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('sort')) {
      app.element('#testimonials-filter').value = urlParams.get('sort');
    }
    app.on('change', '#testimonials-filter', async event => {
      window.history.replaceState(null, null, salla.helpers.addParamToUrl('sort', event.currentTarget.value));
      commentsList.sort = event.currentTarget.value;
      await commentsList.reload();
      commentsList.setAttribute('sort', event.currentTarget.value);
    });
  }
}
Testimonials.initiateWhenReady(['testimonials']);
/******/ })()
;