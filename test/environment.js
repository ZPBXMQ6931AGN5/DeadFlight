// Minimal DOM for the menu and data tests. The frame loop never starts here.
const stub = () => {};
const elements = new Map();
const makeElement = () => ({
  style: { setProperty: stub },
  classList: { add: stub, remove: stub, toggle: stub },
  firstElementChild: { style: {} },
  addEventListener: stub, setAttribute: stub, focus: stub, select: stub,
  querySelector: () => ({ prepend: el => { document.shareButton = el; } }),
  innerHTML: '',
  hidden: false
});
const document = {
  body: makeElement(), documentElement: makeElement(),
  addEventListener: stub, createElement: makeElement,
  getElementById(id) {
    if (!elements.has(id)) elements.set(id, makeElement());
    return elements.get(id);
  }
};
const window = { addEventListener: stub };
const localStorage = { getItem: () => null, setItem: stub, removeItem: stub };
const requestAnimationFrame = stub, setTimeout = stub, clearTimeout = stub;
const innerWidth = 1600, innerHeight = 900, devicePixelRatio = 1;
