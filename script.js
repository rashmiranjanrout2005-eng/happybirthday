const sections = ["home","story","memories","promises","final"];
const show = id => {
  sections.forEach(s => document.getElementById(s).classList.toggle("hidden", s !== id));
  window.scrollTo({top:0,behavior:"smooth"});
};
document.getElementById("beginBtn").addEventListener("click",()=>show("story"));
document.querySelectorAll(".next-btn").forEach(btn=>btn.addEventListener("click",()=>show(btn.dataset.next)));
document.getElementById("replayBtn").addEventListener("click",()=>show("home"));

// Preview photos locally; they are never uploaded or saved by the page.
const photoInput = document.getElementById("photoInput");
const photoCards = Array.from(document.querySelectorAll(".photo-card"));
const previewUrls = [];

photoInput.addEventListener("change", () => {
  previewUrls.forEach(url => URL.revokeObjectURL(url));
  previewUrls.length = 0;

  photoCards.forEach(card => {
    card.classList.remove("has-photo");
    const image = card.querySelector("img");
    image.removeAttribute("src");
  });

  Array.from(photoInput.files).slice(0, photoCards.length).forEach((file, index) => {
    if (!file.type.startsWith("image/")) return;
    const url = URL.createObjectURL(file);
    previewUrls.push(url);
    const card = photoCards[index];
    const image = card.querySelector("img");
    image.src = url;
    card.classList.add("has-photo");
  });

  if (photoInput.files.length > photoCards.length) {
    photoInput.setAttribute("title", "Only the first 3 selected photos will be shown");
  } else {
    photoInput.removeAttribute("title");
  }
});

// Soft floating hearts in the background.
const layer=document.querySelector(".floating-hearts");
function makeHeart(){
  const heart=document.createElement("span");
  heart.className="heart-particle";heart.textContent=Math.random()>.5?"♥":"♡";
  heart.style.left=Math.random()*100+"%";
  heart.style.fontSize=(10+Math.random()*17)+"px";
  heart.style.animationDuration=(9+Math.random()*9)+"s";
  layer.appendChild(heart);setTimeout(()=>heart.remove(),19000);
}
setInterval(makeHeart,1100);
