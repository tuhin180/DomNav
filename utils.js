// elemet maker
export const elementCreator = (elemenName) => {
  return document.createElement(elemenName);
};

// style adder
export const styleAdder = (tag, css) => {
  let cssStyle = "";
  for (let key in css) {
    cssStyle += `${key}: ${css[key]}; `;
  }
  return tag.setAttribute("style", cssStyle);
};

// for attribute adder
export const addAttribute = (tag, attributes) => {
  for (let key in attributes) {
    tag.setAttribute(key, attributes[key]);
  }
  return tag;
};
