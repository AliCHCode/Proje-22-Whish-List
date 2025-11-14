let giveContent = ()=>{
    let toAddPlace = document.querySelector(".mainContainer");
    let header = document.createElement("div");
    header.classList = "header";
    header.innerHTML = `
        <div class="navbar">
                <a href="./index.html" class="navbarItems active">Home</a>
                <a href="./offers.html" class="navbarItems">Offers</a>
                <a href="javascript:void(0)" class="navbarItems" onclick="showPopUp('offer')">Add Offer</a>
                <a href="./products.html" class="navbarItems">Products</a>
                <a href="javascript:void(0)" class="navbarItems" onclick="showPopUp('product')">Add Products</a>
            </div>

    `; 
    toAddPlace.prepend(header);

    // let content = document.createElement("div");
    // content.classList = "content";
    // toAddPlace.appendChild(content);
}
giveContent();