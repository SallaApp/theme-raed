// File options are filled only after the customer uploads, so they must not block the price refresh.
// Native validity is untouched, so add to cart still requires the file.
export const isFileOption = el => el.type === 'file' || el.name?.startsWith('hidden-options');

export const canRefreshPrice = form =>
  Array.from(form.elements).every(el => isFileOption(el) || !el.willValidate || el.validity.valid);
