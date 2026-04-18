const content = document.querySelector(".content");

content.style.display = "flex";
content.style.alignItems = "center";
content.style.justifyContent = "center";
content.style.gap = "20px";

const card = document.createElement("div");
card.style.border = "1px solid #000";
card.style.padding = "20px" ;
card.style.borderRadius = "4px";

const img = document.createElement("img");
img.setAttribute("src","./twitter.svg");
img.setAttribute("alt", "twitter icon");
img.setAttribute("width", "100px");
img.setAttribute("height","100px");

const title = document.createElement("h2");
title.style.fontSize = "50px";
title.textContent = 'twitter';

const text = document.createElement("p");
text.style.fontSize = "25px";
text.textContent = "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Corrupti explicabo autem fugit architecto accusamus exercitationem voluptate facere dicta voluptatum. Officiis?";

const button = document.createElement("button");
button.style
button.style.backgroundColor = "#000";
button.textContent = "read more";

card.appendChild(img)
card.appendChild(sarlavha)
card.appendChild(text)
card.appendChild(button)


content.appendChild(card);
