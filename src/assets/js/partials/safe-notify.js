// SweetAlert2 renders `title`, `html` and `footer` strings as HTML; notify messages are untrusted text.
const asText = (doc, value) => {
  const node = doc.createElement('span');
  node.textContent = value;
  return node;
};

module.exports = function safeNotifyOptions(message, doc = document) {
  if (typeof message !== 'object' || message === null) {
    return { title: asText(doc, message) };
  }
  const { html, footer, ...options } = message;
  if (typeof options.title === 'string') {
    options.title = asText(doc, options.title);
  }
  return options;
};
