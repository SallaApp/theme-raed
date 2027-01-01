/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ 503
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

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
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BasePage);
/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "A", 0, __WEBPACK_DEFAULT_EXPORT__
/* harmony export */ ]);


/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		if(Array.isArray(definition)) {
/******/ 			var i = 0;
/******/ 			while(i < definition.length) {
/******/ 				var key = definition[i++];
/******/ 				var binding = definition[i++];
/******/ 				var descriptor = { enumerable: true, [binding ? "get" : "value"]: binding || definition[i++] };
/******/ 				if(!__webpack_require__.o(exports, key)) Object.defineProperty(exports, key, descriptor);
/******/ 			}
/******/ 		} else {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/************************************************************************/
let __webpack_exports__ = {};
/* harmony import */ var loyalty_base_page_WEBPACK_IMPORTED_MODULE_0_ = __webpack_require__(503);

class Loyalty extends loyalty_base_page_WEBPACK_IMPORTED_MODULE_0_/* ["default"] */ .A {
  onReady() {
    let count = app.element(".count-anime")?.dataset?.count || 0;
    new anime.timeline().add({
      targets: '.loyality-item',
      opacity: [0, 1],
      translateX: [20, 0],
      delay: function (el, i) {
        return i * 100;
      }
    }).add({
      targets: '.star-anime',
      opacity: [0, 1],
      rotate: [50, 0],
      duration: 4000,
      delay: function (el, i) {
        return i * 100;
      }
    }, '-=1000').add({
      targets: `.count-anime`,
      innerText: [0, count],
      duration: 2000,
      easing: "linear",
      round: true,
      delay: function (el, i) {
        return i * 150;
      }
    }, '-=3700').add({
      targets: '.btn-anime',
      opacity: [0, 1],
      duration: 2000,
      translateX: [20, 0],
      delay: function (el, i) {
        return i * 100;
      }
    }, '-=3200');
  }
}
Loyalty.initiateWhenReady(['loyalty']);
;
/* harmony import */ var _base_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(503);

class Brands extends _base_page__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A {
  onReady() {
    // set initial height;
    const nav = document.querySelector('#brands-nav'),
      navWrap = document.querySelector('.brands-nav-wrap');
    navWrap.style.height = nav.clientHeight + 'px';
    app.onClick('.brands-nav__item', ({
      target: btn
    }) => {
      app.all('.brands-nav__item', el => app.toggleElementClassIf(el, 'is-selected', 'unselected', () => el == btn));
    });
    window.addEventListener('scroll', () => {
      let scrolAtTop = window.pageYOffset <= 200;
      app.toggleClassIf('#brands-nav', 'is-not-sticky', 'is-sticky', () => scrolAtTop);
    });
  }
}
Brands.initiateWhenReady(['brands.index']);
/******/ })()
;