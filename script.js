const memes = [
    {img: "img/meme/Cat_Strawbery.jpg", type: "cat", name: "Main character energy"},
    {img: "img/meme/Silycat1.jpg", type: "cat", name: "BLEHHHH :P"},
    {img: "img/meme/cat_bulp.jpg", type: "cat", name: "Im sure that 2 days of no sleep will not affect me "},
    {img: "img/meme/cat_food_disester.jpg", type: "cat", name: "When you try to cook but get cooked instead"},
    {img: "img/meme/Cat_paw.jpg", type: "cat", name: "*Paws at you*"},
    {img: "img/meme/cat_short_legs.jpg", type: "cat", name: "Bulking season went to far"},
    {img: "img/meme/cat_sit_aura.jpg", type: "cat", name: "Bro is aura farming"},
    {img: "img/meme/car_smoke.jpg", type: "car", name: "Healing"},
    {img: "img/meme/dog_smirk.jpg", type: "dog", name: "I promise only one bite"},
    {img: "img/meme/dog_president.jpg", type: "dog", name: "Locked in for my 9 to 5"},
    {img: "img/meme/dog_cooked.jpg", type: "dog", name: "Accepting that im cooked"},
    {img: "img/meme/dog_doge.jpg", type: "dog", name: "Much wow. Very unc"},
    {img: "img/meme/dog_peace.jpg", type: "dog", name: "+1000 aura"},
    {img: "img/meme/seak_smirk.jpg", type: "other", name: "Ate and left no crumbs"},
    {img: "img/meme/horse_side_eye.jpg", type: "other", name: "Bombastic side eye"},
    {img: "img/meme/fish_whit_feet.jpg", type: "other", name: "New drip just dropped"},
    {img: "img/meme/fih.jpg", type: "other", name: "FIH🥀"},
    {img: "img/meme/rabit_shh.jpg", type: "other", name: "Shh, let him cook"},
    {img: "img/meme/bunny_pancake.jpg", type: "other", name: "No thoughts, just pancake"},
    {img: "img/meme/buny_eye.jpg", type: "other", name: "Chat is this real?"}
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