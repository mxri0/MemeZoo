const memes = [
    {img: "img/meme/Cat_Strawbery.jpg", type: "cat", text: "Main character energy"},
    {img: "img/meme/Silycat1.jpg", type: "cat", text: "BLEHHHH :P"},
    {img: "img/meme/cat_bulp.jpg", type: "cat", text: "Im sure that 2 days of no sleep will not affect me "},
    {img: "img/meme/Cat_food_disester.jpg", type: "cat", text: "When you try to cook but get cooked instead"},
    {img: "img/meme/Cat_paw.jpg", type: "cat", text: "*Paws at you*"},
    {img: "img/meme/cat_short_leg.jpg", type: "cat", text: "Bulking season went to far"},
    {img: "img/meme/cat_sit_aura.jpg", type: "cat", text: "Bro is aura farming"},
    {img: "img/meme/car_smoke.jpg", type: "car", text: "Healing"},
    {img: "img/meme/dog_smirk.jpg", type: "dog", text: "I promise only one bite"},
    {img: "img/meme/dog_president.jpg", type: "dog", text: "Locked in for my 9 to 5"},
    {img: "img/meme/dog_cooked.jpg", type: "dog", text: "Accepting that im cooked"},
    {img: "img/meme/dog_doge.jpg", type: "dog", text: "Much wow. Very unc"},
    {img: "img/meme/dog_peace.jpg", type: "dog", text: "+1000 aura"},
    {img: "img/meme/seak_smirk.jpg", type: "other", text: "Ate and left no crumbs"},
    {img: "img/meme/horse_side_eye.jpg", type: "other", text: "Bombastic side eye"},
    {img: "img/meme/fish_whit_feet.jpg", type: "other", text: "New drip just dropped"},
    {img: "img/meme/fih.jpg", type: "other", text: "FIH🥀"},
    {img: "img/meme/rabit_shh.jpg", type: "other", text: "Shh, let him cook"},
    {img: "img/meme/bunny_pancake.jpg", type: "other", text: "No thoughts, just pancake"},
    {img: "img/meme/buny_eye.jpg", type: "other", text: "Chat is this real?"}
];


const btn = document.getElementById("btn");
const result = document.getElementById("result");
const pic = document.getElementById("pic");
const text = document.getElementById("text");
const gallery = document.getElementById("gallery");
const filters = document.querySelectorAll(".filter");

function show(type) {
  gallery.innerHTML = "";

  for (let m of memes) {
    if (type === "all" || m.type === type) {
      gallery.innerHTML += `
        <div class="card">
          <img src="${m.img}" alt="${m.text}">
          <p>${m.text}</p>
        </div>
      `;
    }
  }
}

// random meme

btn.addEventListener("click", function () {
    let i = Math.floor(Math.random() * memes.length);
    pic.src = memes[i].img;
    pic.alt = memes[i].text;
    text.textContent = memes[i].text;
    result.classList.remove("hidden");
    });

for (let f of filters) {
    f.addEventListener("click", function () {
        for (let x of filters) {
            x.classList.remove("active");
        }
        f.classList.add("active");
        show(f.dataset.type);
    });
}

show("all");