const timelineData = [
  { 
    id: "n1", 
    category: "infancia", 
    side: "left", 
    title: "Infância", 
    date: "2008–2014", 
    text: "Anos iniciais da minha vida, onde fui recebido com muito carinho pelos meus familiares.",
    imageUrls: [
      "img/infancia1.jpg",
      "img/infancia2.jpg",
      "img/infancia3.jpg",
      "img/infancia4.jpg"
    ]
  },
  { 
    id: "n2", 
    category: "familiar", 
    side: "right", 
    title: "Laços Familiares", 
    date: "Desde 2008", 
    text: "Desde sempre fui muito fiel e apegado à minha família, onde construí minha base sólida de caráter. O crescimento dela foi ainda mais especial com a chegada da minha sobrinha e da minha namorada, que se tornaram grandes pilares na minha formação.",
    imageUrls: [
      "img/familia1.jpg",
      "img/familia2.jpg",
      "img/familia3.jpg",
      "img/familia4.jpg"
    ]
  },
  { 
    id: "n3", 
    category: "tecnologia", 
    side: "left", 
    title: "Tecnologia na Minha Vida", 
    date: "Desde 2013", 
    text: "Desde os meus 5 anos, quando minha mãe comprou um computador simples da Positivo, eu não desgrudei mais. Aprendi a mexer na internet desde então e me apaixonei pela imensidão de possibilidades que ela trazia.",
    imageUrls: [
      "img/tech1.jpg"
    ]
  },
  {
    id: "n4",
    category: "hobbies",
    side: "right",
    title: "Hobbies",
    date: "",
    text: "Alguns dos meus hobbies favoritos, que fazem parte da minha rotina e me ajudam a relaxar.",
    imageUrls: [
      "img/hobbie1.jpg",
      "img/hobbie2.jpg",
      "img/hobbie3.jpg",
      "img/hobbie4.jpg",
      "img/hobbie5.jpg"
    ]
  },
  { 
    id: "n5", 
    category: "amigos", 
    side: "left", 
    title: "Amizades", 
    date: "2020–Presente", 
    text: "Falando um pouco sobre as amizades que me ajudaram a crescer e me tornaram quem sou hoje. Sou muito grato a cada um deles.",
    imageUrls: [
      "img/amigos1.jpg",
      "img/amigos2.jpg",
      "img/amigos3.jpg",
      "img/amigos5.jpg",
      "img/amigos6.jpg",
      "img/amigos7.jpg",
      "img/amigos8.jpg",
      "img/amigos9.jpg",
      "img/amigos10.jpg"
    ]
  },
  { 
    id: "n6", 
    category: "educacao", 
    side: "right", 
    title: "Vida Escolar", 
    date: "2014–Presente", 
    text: "Da escola primária ao ensino médio, foram anos de aprendizado, desafios e crescimento. Sempre fui muito focado nos estudos, o que me fez desenvolver um verdadeiro gosto por aprender e me superar a cada nota.",
    imageUrls: [
      "img/escola1.jpg",
      "img/escola2.jpg",
      "img/escola3.jpg"
    ]
  },
  { 
    id: "n7", 
    category: "profissional", 
    side: "left", 
    title: "O Impacto do SENAI na Minha Vida", 
    date: "2023–2024", 
    text: "No SENAI encontrei meu caminho na programação. Foi lá que aprendi na prática, desenvolvi minhas primeiras habilidades técnicas e descobri o que realmente quero para o meu futuro.",
    imageUrls: [
      "img/senai1.jpg",
      "img/senai2.jpg",
      "img/senai3.png"
    ]
  },
  {
    id: "n8",
    category: "metas",
    side: "right",
    title: "Metas e Sonhos Futuros",
    date: "2025+",
    text: `Minhas principais metas e sonhos:

    • Curto prazo: Concluir o ensino médio e o curso técnico com boas notas, alcançar estabilidade física e emocional, e fortalecer minha fé e vínculo com a Igreja.
    • Médio prazo: Entrar em uma faculdade, tirar uma boa nota no ENEM e conquistar minha CNH.
    • Longo prazo: Me tornar um profissional reconhecido na área de tecnologia, viajar pelo mundo, contribuir para projetos inovadores e impactantes, e construir uma família, sempre ajudando quem precisa.`,
    imageUrls: [
      "img/meta1.jpg",
      "img/meta2.jpg",
      "img/meta3.jpg",
      "img/meta4.jpeg",
      "img/meta5.jpg"
    ]
  },
];

const timeline = document.getElementById("timeline");
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalDate = document.getElementById("modalDate");
const modalText = document.getElementById("modalText");
const modalImg = document.getElementById("modalImg");
const closeModal = document.getElementById("closeModal");

const prevImgButton = document.getElementById("prevImg");
const nextImgButton = document.getElementById("nextImg");
const imageCounter = document.getElementById("imageCounter");

let currentImageIndex = 0;
let currentItemImageUrls = [];

// Renderizar timeline
timelineData.forEach(item => {
  const div = document.createElement("div");
  div.className = `timeline-item ${item.side} ${item.category}`;
  div.innerHTML = `
    <div class="content">
      <h3>${item.title}</h3>
      <p>${item.date}</p>
    </div>
  `;
  div.addEventListener("click", () => openModal(item));
  timeline.appendChild(div);
});

function openModal(item) {
  modalTitle.textContent = item.title;
  modalDate.textContent = item.date;
  modalText.textContent = item.text;
  currentItemImageUrls = item.imageUrls || [];
  currentImageIndex = 0;
  updateModalImage();
  modal.classList.remove("hidden");
}

function updateModalImage() {
  if (currentItemImageUrls.length > 0) {
    modalImg.src = currentItemImageUrls[currentImageIndex];
    modalImg.alt = `Imagem ${currentImageIndex + 1} de ${currentItemImageUrls.length}`;
    imageCounter.textContent = `${currentImageIndex + 1}/${currentItemImageUrls.length}`;
    const showControls = currentItemImageUrls.length > 1;
    prevImgButton.style.display = nextImgButton.style.display = imageCounter.style.display = showControls ? "block" : "none";
  } else {
    modalImg.src = "https://picsum.photos/seed/noimage/400/300";
    modalImg.alt = "Nenhuma imagem disponível";
    imageCounter.textContent = "0/0";
    prevImgButton.style.display = nextImgButton.style.display = imageCounter.style.display = "none";
  }
}

function showNextImage() {
  currentImageIndex = (currentImageIndex + 1) % currentItemImageUrls.length;
  updateModalImage();
}

function showPrevImage() {
  currentImageIndex = (currentImageIndex - 1 + currentItemImageUrls.length) % currentItemImageUrls.length;
  updateModalImage();
}

function closeModalFunc() {
  modal.classList.add("hidden");
  modalImg.src = "";
  imageCounter.textContent = "";
}

// Eventos
prevImgButton.addEventListener("click", showPrevImage);
nextImgButton.addEventListener("click", showNextImage);
closeModal.addEventListener("click", closeModalFunc);
window.addEventListener("click", e => { if (e.target === modal) closeModalFunc(); });
window.addEventListener("keydown", e => { if (e.key === "Escape") closeModalFunc(); });
