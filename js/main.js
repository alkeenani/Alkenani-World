//? Create A Progress Fill
let ourSkills = document.querySelector(".our-skills");
let ourStates = document.querySelector(".our-states");
let spans = document.querySelectorAll(".skill .progress");
let boxs = document.querySelectorAll(".our-states .box span");
let counts = document.querySelectorAll(".skill .count");
let startSkills = false;
let startSates = false;

window.addEventListener("scroll", () => {
  if (window.scrollY >= ourStates.offsetTop - 500 && !startSates) {
    startSates = true;
    boxs.forEach((e) => {
      let count = 0;
      let iner = setInterval(() => {
        if (count <= Number(e.dataset.count)) {
          e.textContent = count;
          count++;
        } else {
          clearInterval(iner);
        }
      }, 40);
    });
  }
  if (window.scrollY >= ourSkills.offsetTop - 200 && !startSkills) {
    startSkills = true;
    spans.forEach((e, index) => {
      let count = 0;
      let inter = setInterval(() => {
        if (count <= Number(e.dataset.width)) {
          e.style.width = count + "%";
          counts[index].textContent = count + "%";
          count++;
        } else {
          clearInterval(inter);
        }
      }, 25);
    });
  }
});

//? Create CountDwon Function

let data = new Date("Sat Jun  08 2027").getTime();
let event = setInterval(() => {
  let currntDay = new Date().getTime();
  let deffData = data - currntDay;
  if (deffData <= 0) {
    clearInterval(event);
    return;
  }
  let days = Math.floor(deffData / (1000 * 60 * 60 * 24));

  let hours = Math.floor((deffData % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  let minutes = Math.floor((deffData % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((deffData % (1000 * 60)) / 1000);
  document.querySelector(".day").textContent = days;
  document.querySelector(".hour").textContent = hours;
  document.querySelector(".muinte").textContent = minutes;
  document.querySelector(".Scound").textContent = seconds;
}, 1000);

let data1 = new Date("Sat Jun  08 2027").getTime();
let data2 = new Date().getTime();

let deff = data1 - data2;

const apiKey = "8gJKzUYHa2LJ9prZ2Vk7MwgMRY9DyeQJya16gGVNBcDgFsddWhz0K2CV";

let previewVidio = document.querySelector(".preview video");

fetch(
  "https://api.pexels.com/videos/popular?orientation=landscape&per_page=10",
  {
    headers: {
      Authorization: apiKey,
    },
  },
)
  .then((respone) => {
    return respone.json();
  })
  .then((data) => {
    const listVideo = document.querySelector(".list");

    let videos = Array.from(data.videos);
    previewVidio.src = videos[0].video_files[0].link;
    //? Genarte Video List

    videos.forEach((el, i) => {
      const li = document.createElement("li");
      const spanVideo = document.createElement("span");
      listVideo.appendChild(li);
      i === 0 ? li.classList.add("active") : "";
      li.textContent = el.user.name;

      el.duration < 10
        ? (spanVideo.textContent = `00:0${el.duration}`)
        : (spanVideo.textContent = `00:${el.duration}`);
      li.appendChild(spanVideo);
    });
    const lists = document.querySelectorAll(".list li");
    lists.forEach((li, inedx) => {
      li.addEventListener("click", () => {
        lists.forEach((li) => {
          li.classList.remove("active");
        });
        li.classList.add("active");
        previewVidio.src = videos[inedx].video_files[0].link;
      });
    });
  });
