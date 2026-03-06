// console.log('hello');

const categoriesContainer = document.getElementById("categoriesContainer");
const treesContainer = document.getElementById("treesContainer");
const loadingSpinner = document.getElementById("loadingSpinner");
const allTreesBtn = document.getElementById("allTreesBtn");
const treeDetailsModal = document.getElementById("treeDetailsModal"); 
const modalImage = document.getElementById("modalImage");     
const modalCategory = document.getElementById("modalCategory");      
const modalDescription = document.getElementById("modalDescription");
const modalPrice = document.getElementById("modalPrice");
const modalTitle = document.getElementById("modalTitle");




async function loadCategories() {
  // async await
  const res = await fetch(
    "https://openapi.programming-hero.com/api/categories",
  );
  const data = await res.json();
  // console.log(data);
  // console.log(res);
  data.categories.forEach((category) => {
    // console.log(category);
    const btn = document.createElement("button");
    btn.className = "btn btn-outline w-full";
    btn.textContent = category.category_name;
    btn.onclick = ()=> selectCategory(category.id, btn)
    categoriesContainer.appendChild(btn);
  });
}




async function selectCategory(categoryId, btn) {
  console.log(categoryId,btn);
  showLoading();
  
  // Update active button style
  const allBtn = document.querySelectorAll("#categoriesContainer button, #allTreesBtn");
  allBtn.forEach(btn=>{
    btn.classList.remove("btn-primary");
    btn.classList.add("btn-outline");
    
  })
  btn.classList.add("btn-primary");
  btn.classList.remove("btn-outline");
  
  const res = await fetch(`https://openapi.programming-hero.com/api/category/${categoryId}`);
  const data = await res.json();
  displayTrees(data.plants);
  hideLoading();
} 



async function loadTrees() {
  showLoading();
  loadingSpinner.classList.add("flex");
  const res = await fetch("https://openapi.programming-hero.com/api/plants");
  const data = await res.json();
  hideLoading();
  displayTrees(data.plants);
}



function displayTrees(trees) {
  trees.forEach((tree) => {
    // console.log(tree);
    const card = document.createElement("div")
    card.className = "card bg-white shadow-sm";
    card.innerHTML = `
     <figure>
        <img
          src="${tree.image}"
          alt="${tree.name}"
          title= "${tree.name}"
          class= "h-48 w-full object-cover hover:cursor-pointer hover:opacity-90"
          onclick="openTreeModal(${tree.id})"
        />
      </figure>
      <div class="card-body">
        <h2 class="card-title cursor-pointer hover:text-[#00BF83]" onclick="openTreeModal(${tree.id})">${tree.name}</h2>
        <p class="line-clamp-2">
          A card component has a figure, a body part, and inside body there are
          title and actions parts
        </p>
        <div class="badge badge-soft badge-info ">${tree.category}</div>
        <div class="card-actions justify-between items-center">
          <h2 class="font-bold text-xl text-[#00BF83]">$${tree.price}</h2>
          <button onclick="addToCart()" class="btn btn-primary bg-[#00BF83] border-none">
            Cart
          </button>
        </div>
      </div>
    `;
    treesContainer.appendChild(card);
     
  });
}

//


// spinner function
function showLoading(){
  loadingSpinner.classList.remove("hidden");
  treesContainer.innerHTML = "";
}
function hideLoading(){
  loadingSpinner.classList.add("hidden")
}


// Update active button style
allTreesBtn.addEventListener("click", ()=>{
  const allBtn = document.querySelectorAll("#categoriesContainer button, #allTreesBtn");
  allBtn.forEach(btn=>{
    btn.classList.remove("btn-primary");
    btn.classList.add("btn-outline");
    
  })
  allTreesBtn.classList.add("btn-primary");
  allTreesBtn.classList.remove("btn-outline");
  
  loadTrees();
})

// modal function
async function openTreeModal(treeId){
  console.log(treeId, "treeId");
  const res = await fetch(`https://openapi.programming-hero.com/api/plant/${treeId}`);
  const data = await res.json();
  const plantDetails = data.plants
  console.log(plantDetails, "data");
  modalTitle.textContent = plantDetails.name
  modalImage.src = plantDetails.image
  modalCategory.textContent = plantDetails.category
  modalDescription.textContent = plantDetails.description
  modalPrice.textContent = plantDetails.price
  treeDetailsModal.showModal();
}



loadCategories();
loadTrees();