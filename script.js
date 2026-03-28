const images = [
  "https://static.netshoes.com.br/produtos/chuteira-futsal-umbro-pro-5-bump/18/SID-016M-018/SID-016M-018_zoom3.jpg?ts=1773250924&ims=1088x",
  "https://static.netshoes.com.br/produtos/chuteira-futsal-umbro-pro-5-bump-unissex/26/2IA-2818-026/2IA-2818-026_zoom2.jpg?ts=1774436014&ims=1088x",
  "https://static.netshoes.com.br/produtos/chuteira-futsal-umbro-pro-5-bump-kintsugi-unissex/64/SID-00Q9-164/SID-00Q9-164_zoom1.jpg?ts=1774687225&ims=1088x"
];

let index = 0;
const img = document.getElementById("carousel-img");

setInterval(() => {
  index = (index + 1) % images.length;
  img.src = images[index];
}, 3000);
