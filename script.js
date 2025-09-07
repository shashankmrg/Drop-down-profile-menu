let subMenu = document.getElementById("subMenu")
let toggleImg = document.getElementById("toggle-img")

toggleImg.addEventListener('click', () => {
    console.log('button clicked');
    subMenu.classList.toggle("open-menu")
}) 
