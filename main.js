
function showImage(seconds = 5){

  const overlay = document.getElementById("image-overlay");

  overlay.style.display = "flex";

  // 指定秒数後に画像を消す
  setTimeout(() => {
    overlay.style.display = "none";
  }, seconds * 1000);

}
