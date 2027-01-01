/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./src/assets/js/partials/wishlist-card.js"
/*!*************************************************!*\
  !*** ./src/assets/js/partials/wishlist-card.js ***!
  \*************************************************/
() {

eval("{class WishlistCard extends HTMLElement {\n  connectedCallback() {\n    if (!this.product) {\n      return salla.logger.warn('custom-wishlist-card:: product does not exist!');\n    }\n    salla.onReady(() => this.render());\n  }\n  render() {\n    this.setAttribute('id', `wishlist-product-${this.product.id}`);\n    this.classList.add('product-entry', 'product-entry--wishlist');\n    this.innerHTML = `\n        \u003cdiv class=\"flex items-center mb-4 sm:mb-0\">\n          \u003ca href=\"${this.product.url}\" class=\"product-entry__image\">\n            \u003cimg class=\"object-cover w-full h-full\" src=\"${this.product.image.url}\" loading=\"lazy\" alt=\"${this.product.image.alt}\" />\n          \u003c/a>\n          \u003cdiv class=\"flex-1 rtl:pr-5 ltr:pl-5\">\n            \u003ch3 class=\"text-sm text-gray-800 leading-6 mb-1.5 rtl:pl-5 ltr:pr-5 rtl:md:pl-8 ltr:md:pr-8 line-clamp-1\">\n              \u003ca href=\"${this.product.url}\">${this.product.name}\u003c/a>\n            \u003c/h3>\n            \u003cdiv class=\"w-full center-between\">\n              ${this.product.is_on_sale ? `\n                \u003cdiv class=\"space-x-1 rtl:space-x-reverse\">\n                  \u003ch4 class=\"inline-block text-sm font-bold text-red-400\">${salla.money(this.product.sale_price)}\u003c/h4>\n                  \u003cspan class=\"text-sm text-gray-500 line-through\">${salla.money(this.product.regular_price)}\u003c/span>\n                \u003c/div>\n              ` : `\n                \u003ch4 class=\"text-sm font-bold\">${salla.money(this.product.price)}\u003c/h4>\n              `}\n            \u003c/div>\n          \u003c/div>\n        \u003c/div>\n        \u003cdiv class=\"flex items-center space-x-4 rtl:space-x-reverse\">\n          \u003csalla-add-product-button product-status=\"${this.product.status}\" product-id=\"${this.product.id}\" product-type=\"${this.product.type}\" loader-position=\"center\" fill=\"outline\" class=\"flex-grow w-full sm:grow-0 md:w-40\">\n          \u003c/salla-add-product-button>\n          \u003csalla-button loader-position=\"center\" shape=\"icon\" size=\"small\" color=\"danger\" class=\"btn--delete\" onclick=\"salla.wishlist.remove(${this.product.id})\">\n            \u003ci class=\"sicon-cancel\">\u003c/i>\n          \u003c/salla-button>\n        \u003c/div>\n  `;\n  }\n}\ncustomElements.define('custom-wishlist-card', WishlistCard);\n\n//# sourceURL=webpack://theme-raed/./src/assets/js/partials/wishlist-card.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = {};
/******/ 	__webpack_modules__["./src/assets/js/partials/wishlist-card.js"]();
/******/ 	
/******/ })()
;