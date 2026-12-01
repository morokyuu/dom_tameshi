
const imageList = [
  "koujityu.png",
  "nerujikan.png",
  "syokuji.png"
];

// ページ読み込み時にプルダウンを作る
window.addEventListener("DOMContentLoaded", () => {

  const select = document.getElementById("image-select");

  imageList.forEach(filename => {

    const option = document.createElement("option");

    option.value = filename;
    option.textContent = filename;

    select.appendChild(option);
  });
});

function showImage(seconds = 5){

  const overlay = document.getElementById("image-overlay");
  const select = document.getElementById("image-select");
  const img = document.getElementById("overlay-image");

  img.src = "./image/" + select.value;

  overlay.style.display = "flex";

  // 指定秒数後に画像を消す
  setTimeout(() => {
    overlay.style.display = "none";
  }, seconds * 1000);

}
