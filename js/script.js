// -------------------------
// POSTS INICIAIS
// -------------------------
const postsData = [
  { id: 1, src: "img/im.png" },
  { id: 2, src: "img/1.png" },
  { id: 3, src: "img/2.png" },
  { id: 4, src: "img/3.png" },
  { id: 5, src: "img/4.png"},
  { id: 6, src: "img/5.png"}
  
];
const reelsData = [
  { id: "reel1", src: "img/2.png" },
  { id: "reel2", src: "img/r.png" },
  { id: "reel3", src: "img/r2.png" },
  { id: "reel4", src: "img/r3.png" }

];

const taggedData = [
  { id: "tagged1", src: "img/t3.png" },
  { id: "tagged2", src: "img/t2.png" }
];

const postsGrid = document.getElementById('posts');

// Criar card de post
function createPostCard(p){
  const el = document.createElement('a');
  el.href = '#';
  el.className = 'post';
  el.innerHTML = `<img loading=lazy src="${p.src}" alt="Post ${p.id}">`;
  el.addEventListener('click', (e)=>{
    e.preventDefault();
    openLightbox(p);
  });
  return el;
}

// Renderizar posts
function renderPosts(list){
  postsGrid.innerHTML = '';
  list.forEach(p=>postsGrid.appendChild(createPostCard(p)));
}

// Render inicial
renderPosts(postsData);

// -------------------------
// LIGHTBOX
// -------------------------
const lightbox = document.getElementById('lightbox');
const lbContent = document.getElementById('lightbox-content');

function openLightbox(p){
  lbContent.innerHTML = `
    <span class="close-btn" onclick="closeLightbox()">✖</span>
    <img src="${p.src}" alt="Post ${p.id}">
  `;
  lightbox.classList.add('open');
}
function closeLightbox(){ 
  lightbox.classList.remove('open'); 
}
lightbox.addEventListener('click',(e)=>{
  if(e.target===lightbox) closeLightbox();
});

// -------------------------
// TROCA DE ABAS (Posts / Reels / Marcadas)
// -------------------------
const tabs = document.querySelectorAll(".tab");

// Dados de exemplo para Reels e Marcadas
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    // remover 'active' de todas
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    const type = tab.dataset.tab;
    if (type === "posts") {
      renderPosts(postsData);
    } else if (type === "reels") {
      renderPosts(reelsData);
    } else if (type === "tagged") {
      renderPosts(taggedData);
    }
  });
});

// -------------------------
// BOTÃO SEGUIR / SEGUINDO
// -------------------------
const followBtn = document.querySelector(".actions .btn");
followBtn.classList.add("following"); // estado inicial

followBtn.addEventListener("click", () => {
  if (followBtn.classList.contains("following")) {
    followBtn.classList.remove("following");
    followBtn.classList.add("follow");
    followBtn.textContent = "Seguir";
  } else {
    followBtn.classList.remove("follow");
    followBtn.classList.add("following");
    followBtn.textContent = "Seguindo";
  }
});

// -------------------------
// BOTÃO ENVIAR MENSAGEM -> abre modal
// -------------------------
const msgBtn = document.querySelectorAll(".actions .btn")[1]; 
msgBtn.addEventListener("click", ()=>{
  lbContent.innerHTML = `
    <div style="padding:20px;text-align:center;color:#fff">
      <h2>Mensagens</h2>
      <p>(simulação de chat)</p>
      <button id="closeMsg" class="btn" style="margin-top:15px">Fechar</button>
    </div>
  `;
  lightbox.classList.add("open");
  document.getElementById("closeMsg").onclick = closeLightbox;
});

// -------------------------
// STORIES (HIGHLIGHTS)
// -------------------------
const highlights = document.querySelectorAll(".highlight img");
const storyModal = document.getElementById("storyModal");
const storyImg = document.getElementById("storyImage");
const storyProgress = document.getElementById("storyProgress");

let storyTimer;

highlights.forEach(img=>{
  img.addEventListener("click", ()=>{
    openStory(img.src);
  });
});

function openStory(src){
  storyImg.src = src;
  storyModal.classList.add("active");
  storyProgress.style.transition = "none";
  storyProgress.style.width = "0%";
  setTimeout(()=>{
    storyProgress.style.transition = "width 5s linear";
    storyProgress.style.width = "100%";
  },50);

  storyTimer = setTimeout(closeStory,5000); // fecha em 5s
}

function closeStory(){
  storyModal.classList.remove("active");
  storyImg.src = "";
  storyProgress.style.width = "0%";
  clearTimeout(storyTimer);
}

// Fechar clicando em qualquer lugar
storyModal.addEventListener("click", closeStory);
// Alterar link da bio dinamicamente
const bioLink = document.querySelector(".bio a");

// URL de destino
const newUrl = "https://linktr.ee/putao?fbclid=PAZXh0bgNhZW0CMTEAAadPdCh-c06T5QxCvOKWBQ6vNdnkNCpXLzTsX84W9XWdxSIyi_4t4EdqDA_Tuw_aem_990xWdylK3a9_TmQs1DINA";
const newText = "linktr.ee/putao";

// Aplicar
bioLink.href = newUrl;
bioLink.textContent = newText;
