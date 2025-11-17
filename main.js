import { elementCreator, styleAdder, addAttribute } from "./utils.js";
import {
  navStyle,
  container,
  leftDivStyle,
  bodyStyle,
  attribute,
  logostyle,
  ulStyle,
  rightDivStyle,
  inputAttribute,
  inputStyle,
  btnWrapperStyle,
  buttonStyle,
} from "./allstyle.js";

// selet nav section
const navItem = document.querySelector("#navItem");

const AllTags = [
  "div",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "p",
  "a",
  "ul",
  "li",
  "img",
  "input",
];
// univversal style
const body = document.body;
styleAdder(body, bodyStyle);

// tag creator
const [div, h1, h2, h3, h4, h5, p, a, ul, li, img, input] = AllTags.map(
  (tagName) => elementCreator(tagName)
);
// nav style adder
styleAdder(navItem, navStyle);

// container div
const containerDiv = navItem.appendChild(div);
styleAdder(containerDiv, container);

// divLeft
const leftDiv = elementCreator("div");
containerDiv.appendChild(leftDiv);
styleAdder(leftDiv, leftDivStyle);

// add image tag
const imgtag = leftDiv.appendChild(img);
addAttribute(imgtag, attribute);
styleAdder(imgtag, logostyle);

// ul and ulstyle
const ultag = leftDiv.appendChild(ul);
styleAdder(ultag, ulStyle);

// anchor tags
const anchorContent = [
  "Platform",
  "Solutions",
  "Resources",
  "Open Source",
  "Enterprise",
  "Pricing",
];
anchorContent.forEach((text) => {
  const liTag = elementCreator("li");
  const aTag = elementCreator("a");

  aTag.innerText = text;

  liTag.appendChild(aTag);
  ultag.appendChild(liTag);
});
// Right div
const rightDiv = elementCreator("div");
containerDiv.appendChild(rightDiv);
styleAdder(rightDiv, rightDivStyle);

// input tag
const inputTag = rightDiv.appendChild(input);
addAttribute(inputTag, inputAttribute);
styleAdder(inputTag, inputStyle);

// buttonWrapper
const buttorWraper = elementCreator("div");
styleAdder(buttorWraper, btnWrapperStyle);
rightDiv.appendChild(buttorWraper);

// 3button
["signup", "signIn", "contact"].forEach((name) => {
  const buttons = elementCreator("button");
  buttons.innerHTML = name;
  buttorWraper.appendChild(buttons);
  styleAdder(buttons, buttonStyle);
});

console.log(document);
