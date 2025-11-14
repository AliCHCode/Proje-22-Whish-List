/* *//* CSS GIVER */
let giveCSS = ()=>{
    let head = document.querySelector("head");
    let link = document.createElement("link");
    link.classList="linkToRemove"
    link.rel="stylesheet"
    link.href="./popUp.css"
    head.appendChild(link);
}
giveCSS();







/*  *//* HANDLERS */
let buttonHandler = (event)=>{
    let type = event.target.dataset.type;
    let infos = document.querySelectorAll(".popUpInputsProduts");
    let local = JSON.parse(localStorage.getItem(type)) || []
    let currentArray = Array.from(infos).map(item=> item.value);
    let isEdit = event.target.dataset.isedit;
    if(isEdit){
        if(type === "products"){
            let oldName = event.target.dataset.name;
            let oldPiece = event.target.dataset.piece;
            newLocal = local.filter(item=>  !(item[0]===oldName && item[1]===oldPiece));

            expelledPRD = local.filter(item=>  item[0]===oldName && item[1]===oldPiece)[0];
            PRDtoChange = currentArray[0];
            console.log("expelledPRD =",expelledPRD[0]);
            console.log("PRDtoChange =",PRDtoChange);

            let offersArray = JSON.parse(localStorage.getItem("offers"));
            console.log("offersArray =" ,offersArray);

            offersArray.forEach((person)=>{
                person[2].forEach((item)=>{
                    if (item[0] === expelledPRD[0]){
                        item[0] = PRDtoChange;
                    }
                })
            })
            localStorage.setItem("offers",JSON.stringify(offersArray))

        }
        else if(type === "offers"){
            let oldName = event.target.dataset.name;
            let oldDate = event.target.dataset.date;
            console.log(oldName);
            console.log(oldDate);
            newLocal = local.filter(item=> !(item[0]===oldName && item[1]===oldDate));
        }
    }
    else{
        newLocal = local;
    }
    if(type === "offers" && isEdit){
        let oldName = event.target.dataset.name;
        let oldDate = event.target.dataset.date;
        expelledPerson = local.filter(item=> item[0]===oldName && item[1]===oldDate)[0];
        expelledPerson.shift();
        expelledPerson.shift();
        expelledPerson.unshift(currentArray[1]);
        expelledPerson.unshift(currentArray[0]);
        currentArray = expelledPerson;
        console.log("expelledPerson =", expelledPerson);
        console.log("currentArray =", currentArray);
    }
    else if(type === "offers") currentArray.push([]); 

    let isHave = newLocal.some(item => JSON.stringify(item) === JSON.stringify(currentArray));
    if(!isHave){
        newLocal.push(currentArray);
        console.log("newLocal =",newLocal)
        localStorage.setItem(type,JSON.stringify(newLocal));
        closePopUp();
        
        /* buraya "başarıyla eklendi" toast ı gelecek */
        /* toast ta offers/products a giden buton olacak */
        console.log("its added")
        pageControllerCreater();
    }
    else{
        console.log("its already available")
        alert("its already available");
        /* buraya "zaten var" toast ı gelecek */
    }
} 

let closePopUp = ()=>{
    let popUpToRemove = document.querySelector(".popUpBG");
    if(popUpToRemove){
        popUpToRemove.remove();
    }
    document.querySelector(".mainContainer").style.opacity = "1";
}


/* *//* GIVE HANDLERS */
let giveAddButtonHandler = ()=>{
    let button = document.querySelector(".addButton");
    button.removeEventListener("click",buttonHandler);
    button.addEventListener("click",buttonHandler);
}

let giveCloseHandler = ()=>{
    let closeButton = document.querySelector(".closeButton");
    closeButton.removeEventListener("click", closePopUp);
    closeButton.addEventListener("click", closePopUp);
}


/* *//* SHOW POPUP */
let giveBody = (inCometype,isEdit,DataName,DataInfo)=>{
    closePopUp();
    let body = document.querySelector("body");
    let popUp = document.createElement("div");
    popUp.classList= "popUpBG"
    if(!isEdit){
        if(inCometype === "offer"){
            popUp.innerHTML=`
                <div class="popUpContainer OfferPopUpContainer">
                
                <div class="closeButton"><i class="fa-solid fa-xmark"></i></div>
                
                <div class="popUpTitle OfferPopUpTitle">Add Offer from Down Here</div>
                
                <div class="popUpInputContainer OfferPopUpInputContainer">
                <input class="popUpInputsProduts inputNameOF" type="text" id="isim" placeholder="Offer Name">
                <input class="popUpInputsProduts inputDateOF" type="date" id="date" placeholder="Date">
                </div>
                
                <div class="addButton addOfferButton" data-type="offers">Add Offer</div>
                
                </div>
            `;
        }
        else if(inCometype === "product"){
            popUp.innerHTML=`
                <div class="popUpContainer ProductPopUpContainer">
                
                <div class="closeButton"><i class="fa-solid fa-xmark"></i></div>
                
                <div class="popUpTitle productPopUpTitle">Add Product from Down Here</div>
                
                <div class="popUpInputContainer productPopUpInputContainer">
                <input class="popUpInputsProduts inputNamePRD" type="text" id="isim" placeholder="Product Name">
                <input class="popUpInputsProduts inputPricePRD" type="number" id="price" placeholder="Piece Price $">
                </div>
                
                <div class="addButton addProductButton" data-type="products">Add Product</div>
                
                </div>
            `;
        }
    }
    else if(isEdit){
      
        if(inCometype === "offer"){
            // let itemDate = itemPriceOrDate.split("-").reverse().join("-");
            let incomeOffersArray = JSON.parse(localStorage.getItem("offers"));
            console.log(incomeOffersArray);
            let selectedPersonsProducts = incomeOffersArray.filter(item => item[0]===DataName && item[1]=== DataInfo)[0][2];
            console.log("selectedPersonsProducts =",selectedPersonsProducts);
            popUp.innerHTML=`
                <div class="popUpContainer OfferPopUpContainer">
                
                <div class="closeButton"><i class="fa-solid fa-xmark"></i></div>
                
                <div class="popUpTitle OfferPopUpTitle">Edit Offer from Down Here</div>
                
                <div class="popUpInputContainer OfferPopUpInputContainer">
                <input class="popUpInputsProduts inputNameOF" value="${DataName}" type="text" id="isim" placeholder="Offer Name">
                <input class="popUpInputsProduts inputDateOF" value="${DataInfo}" type="date" id="date" placeholder="Date">
                </div>

                <div class="productBox addProductButton" onclick="addAProductToYourOfferPopUp('${DataName}','${DataInfo}')"><i class="fa-solid fa-plus"></i></div>
                
                <div class="addButton addOfferButton" data-type="offers" data-isEdit="true" data-name="${DataName}" data-date="${DataInfo}">Edit Offer</div>
                
                </div>
            `;
            let incomePRDArray = JSON.parse(localStorage.getItem("products"));
            console.log("incomePRDArray =",incomePRDArray)
            selectedPersonsProducts.forEach((item)=>{
                // console.log("item =",item)
                // console.log("item Name =",item[0])
                // console.log("item Piece =",item[1])

                let price = incomePRDArray.filter(PRD => PRD[0]===item[0])[0]?.[1]||0;
                // console.log("price =",price);

                let productBox = document.createElement("div")
                productBox.classList="productBox productContentContainer";
                productBox.innerHTML=`<div class="productBoxContentsBoxs productContentName">${item[0]}</div>
                    <div class="verticalRods"></div>
    
                    <div class="pieceAdjusterContainer">
                        <i class="fa-solid fa-caret-up adjusters adjusterIncreaser" onclick="adjusterHandler('increase','${DataName}','${DataInfo}','${item[0]}','${item[1]}')"></i>
                        <div class="productBoxContentsBoxs productContentPiece">${item[1]}x</div>
                        <i class="fa-solid fa-caret-up adjusters adjusterReducer" onclick="adjusterHandler('decrease','${DataName}','${DataInfo}','${item[0]}','${item[1]}')"></i>
                    </div>
                    
                    <div class="crossRodBox">
                        <div class="verticalRods toLeftCrossRod"></div>
                        <div class="verticalRods toRightCrossRod"></div>
                    </div>
                    <div class="productBoxContentsBoxs productContentPiecePrice">${price}$</div>
                    <div class="equalRodBox">
                        <div class="verticalRods equalLeftRod"></div>
                        <div class="verticalRods equalRightRod"></div>
                    </div>
                    <div class="productBoxContentsBoxs productContentTotalPrice">${item[1]*price}$</div>`;
                    let parentItem = popUp.querySelector(".addProductButton")
                    parentItem.parentNode.insertBefore(productBox, parentItem)
            });
            /* locale forEach dönülecek *//* DONE */
        }
        
        else if(inCometype === "product"){
            popUp.innerHTML=`
                <div class="popUpContainer ProductPopUpContainer">
                
                <div class="closeButton"><i class="fa-solid fa-xmark"></i></div>
                
                <div class="popUpTitle productPopUpTitle">Edit Product from Down Here</div>
                
                <div class="popUpInputContainer productPopUpInputContainer">
                <input class="popUpInputsProduts inputNamePRD" value ="${DataName}" type="text" id="isim" placeholder="Product Name">
                <input class="popUpInputsProduts inputPricePRD" value ="${DataInfo}" type="number" id="price" placeholder="Piece Price $">
                </div>
                
                <div class="addButton addProductButton" data-type="products" data-isedit="true" data-name="${DataName}" data-piece="${DataInfo}">Edit Product</div>
                
                </div>
            `;
        }
    }
    body.appendChild(popUp);
    giveAddButtonHandler();
    giveCloseHandler();
    
    document.querySelector(".mainContainer").style.opacity = "0";
}


/* *//* POPUP STARTER */
let showPopUp = (type)=>{
    giveBody(type);
}















let showInspectOfferPopUp = (name,date,array)=>{
    closePopUp();
    let body = document.querySelector("body");
     /* locale forEach dönülecek */
    let popUp = document.createElement("div");
    popUp.classList= "popUpBG"
    popUp.innerHTML=`<div class="popUpContainer OfferPopUpContainer">

            <div class="closeButton"><i class="fa-solid fa-xmark"></i></div>

            <div class="popUpTitle OfferPopUpTitle">MY OFFER</div>

            <div class="popUpInputContainer OfferPopUpInputContainer">
                <div class="popUpTitle OfferPopUpName OfferPopUpInfos">${name}</div>
                <div class="popUpTitle OfferPopUpDate OfferPopUpInfos">${date}</div>
            </div>



            <div class="addButton addOfferButton" data-type="offers">Add Product</div>

        </div>`;

    let offers = JSON.parse(localStorage.getItem("offers"));
    let person = offers.filter(item=> item[0]===name && item[1]===date)[0];
    // console.log("person =",person);
    person[2].forEach((item)=>{
        // console.log("item =",item);
        let localProducts = JSON.parse(localStorage.getItem("products"));
        // console.log("localProducts =",localProducts);
        let price = localProducts.filter(PRD=> PRD[0]===item[0])[0]?.[1]||0;
        // console.log("price =",price)
        let product = document.createElement("div");
        product.classList="productBox productContentContainer productContentContainerOnWiewMenu";
        product.dataset.name=`${item[0]}`;
        product.dataset.price=`${item[1]}`;
        product.innerHTML=`
            <div class="trashBox"><i class="fa-solid fa-trash-can"></i></div>
                <div class="productBoxContentsBoxs productContentName">${item[0]}</div>
                <div class="verticalRods"></div>

                    <div class="productBoxContentsBoxs productContentPiece">${item[1]}x</div>
                
                <div class="crossRodBox">
                    <div class="verticalRods toLeftCrossRod"></div>
                    <div class="verticalRods toRightCrossRod"></div>
                </div>
                <div class="productBoxContentsBoxs productContentPiecePrice">${price}$</div>
                <div class="equalRodBox">
                    <div class="verticalRods equalLeftRod"></div>
                    <div class="verticalRods equalRightRod"></div>
                </div>
                <div class="productBoxContentsBoxs productContentTotalPrice">${item[1]*price}$</div>
        `;
        let parentItem = popUp.querySelector(".addOfferButton")
        parentItem.parentNode.insertBefore(product, parentItem)
    })

    body.appendChild(popUp);
    giveInspectButtonHandler(name,date);
    giveProductDeleteBoxHandler(name,date,person[2]);
    giveCloseHandler();
    
    document.querySelector(".mainContainer").style.opacity = "0";
};

let giveInspectButtonHandler = (name,date)=>{
    let button = document.querySelector(".addButton");
    button.removeEventListener("click",()=> addAProductToYourOfferPopUp(name,date));
    button.addEventListener("click",()=> addAProductToYourOfferPopUp(name,date));
}





let giveProductDeleteBoxHandler = (name,date,personPRDs)=>{
    let buttons = document.querySelectorAll(".productContentContainerOnWiewMenu");
    buttons.forEach((item)=>{
        let prdName = item.dataset.name;
        item.removeEventListener("click",()=>deleteProductToYourOffer(name,date,personPRDs,prdName));
        item.addEventListener("click",()=>deleteProductToYourOffer(name,date,personPRDs,prdName));
    })
}
let deleteProductToYourOffer = (name,date,personPRDs,prdName)=>{
    /* buraya offer daki tıklanan product ı silecek olan kod gelecek */
    
    // console.log("personPRDs =",personPRDs);
    // console.log("prdName =",prdName);
    let remaindedArray = personPRDs.filter(item=> !(item[0]===prdName));
    // console.log("remaindedArray =",remaindedArray);
    let incomeOffersArray = JSON.parse(localStorage.getItem("offers"));
    // console.log("incomeOffersArray =",incomeOffersArray);
    // console.log("personName =",name);
    // console.log("personDate =",date);
    let offersArrayWithOutPerson = incomeOffersArray.filter(item=> !(item[0]===name && item[1]===date));
    let incomePerson = incomeOffersArray.filter(item=> item[0]===name && item[1]===date)[0];
    // console.log("offersArrayWithOutPerson =", offersArrayWithOutPerson);
    // console.log("incomePerson =",incomePerson);
    incomePerson.pop();
    incomePerson.push(remaindedArray);
    offersArrayWithOutPerson.push(incomePerson);
    // console.log(offersArrayWithOutPerson);
    localStorage.setItem("offers",JSON.stringify(offersArrayWithOutPerson));
    showInspectOfferPopUp(name,date);

    // console.log("delete ye tıklandı",name,date,personPRDs,prdName);
}





let addAProductToYourOfferPopUp = (name,date) =>{
    closePopUp();
    let body = document.querySelector("body");
     /* locale forEach dönülecek */
    let popUp = document.createElement("div");
    popUp.classList= "popUpBG"
    popUp.innerHTML=`<div class="popUpContainer ProductPopUpContainer addProductToYourOfferContainer">
    
    <div class="closeButton"><i class="fa-solid fa-xmark"></i></div>
    
    <div class="popUpTitle productPopUpTitle">Add a Product to Your Offer</div>
    `;

    let products = JSON.parse(localStorage.getItem("products"));
    products.forEach((item)=>{
        let product = document.createElement("div");
        product.classList="productBox productContentContainer productContentContainerOnAddAProductMenu";
        product.dataset.name=`${item[0]}`;
        product.dataset.price=`${item[1]}`;
        product.innerHTML=`
            <div class="trashBox"><i class="fa-solid fa-plus"></i></div>
            <div class="productBoxContentsBoxs productContentName">${item[0]}</div>
            
            <div class="verticalRods"></div>
            <div class="productBoxContentsBoxs productContentPiece">1x</div>
            
            <div class="crossRodBox">
            <div class="verticalRods toLeftCrossRod"></div>
            <div class="verticalRods toRightCrossRod"></div>
            </div>
            
            <div class="productBoxContentsBoxs productContentPiecePrice">${item[1]}$</div>
        `;
        popUp.querySelector(".addProductToYourOfferContainer").appendChild(product);
    })

    body.appendChild(popUp);
    giveProductAdderClickHandler(name,date);
    giveCloseHandler();
    
    document.querySelector(".mainContainer").style.opacity = "0";
}

let giveProductAdderClickHandler = (offerName,date)=>{
    let buttons = document.querySelectorAll(".productContentContainerOnAddAProductMenu");
    buttons.forEach((item)=>{
        let PName = item.dataset.name;
        let price = item.dataset.price;
        
        item.removeEventListener("click",()=> addProductToYourOffer(offerName,date,PName,price));
        item.addEventListener("click",()=> addProductToYourOffer(offerName,date,PName,price));
    })
}

let addProductToYourOffer = (offerName,date,PName,price)=>{
    console.log("PName",PName);
    console.log("price",price);
    /* Buraya; offer a ,tıklanan product ı ekleme kodları gelecek */
    let inComeOffers = JSON.parse(localStorage.getItem("offers"));
    let arrayToAdd = [PName,1];
    let findedArray = inComeOffers.filter(item=> item[0]===offerName && item[1]===date)[0];
    let cleanedArray = inComeOffers.filter(item=> !(item[0]===offerName && item[1]===date));
    console.log("arrayToAdd",arrayToAdd)
    console.log("findedArray",findedArray)
    console.log("cleanedArray",cleanedArray)
    
    let isHave = findedArray[2].some(product=> JSON.stringify(product)===JSON.stringify(arrayToAdd))
    console.log("isHave =",isHave);

    if(isHave){
       alert("Its already added to your offer's product list"); 
    }
    else{
        findedArray[2].push(arrayToAdd);
        cleanedArray.push(findedArray);
        localStorage.setItem("offers",JSON.stringify(cleanedArray));
    }
    
    closePopUp();
    showInspectOfferPopUp(offerName,date);
}




















let sidePageCreator = (type)=>{
    let addHere = document.querySelector(".content");
    addHere.innerHTML="";
    let local = JSON.parse(localStorage.getItem(type));
    if(local){
        local.forEach((item)=>{
            let boxContainer = document.createElement("div");
            boxContainer.classList = "offerContainer"; 
            boxContainer.dataset.name = item[0];
            if(type === "offers"){
            boxContainer.dataset.date = item[1];
                boxContainer.innerHTML=`<div class="offerContentContainer">

                        <div class="offerInfoContainer">
                            <div class="offerName">${item[0]}</div>
                            <div class="offerDate">${item[1]}</div>
                        </div>

                        <div class="verticalRods"></div>

                        <div class="toolsContainer">

                            <div class="offerTool inspectButton" onclick="showInspectOfferPopUp('${item[0]}','${item[1]}','${item[2]}')">
                                    <i class="fa-solid fa-eye"></i>
                            </div>

                            <div class="offerTool editButton" onclick="giveBody('offer','yes','${item[0]}','${item[1]}')">
                                    <i class="fa-solid fa-pencil"></i>
                            </div>

                            <div class="offerTool deleteButton" onclick="deletePOHandler('offers','${item[0]}','${item[1]}')">
                                    <i class="fa-solid fa-xmark"></i>
                            </div>

                        </div>
                        
                </div>`;
            }
            else if (type === "products"){
            boxContainer.dataset.piece = item[1];
                boxContainer.innerHTML=`<div class="offerContentContainer">

                            <div class="offerInfoContainer">
                                <div class="offerName">${item[0]}</div>
                                <div class="offerDate">${item[1]}$</div>
                            </div>

                            <div class="verticalRods"></div>

                            <div class="toolsContainer">

                                <div class="offerTool editButton" onclick="giveBody('product','yes','${item[0]}','${item[1]}')">
                                        <i class="fa-solid fa-pencil"></i>
                                </div>

                                <div class="offerTool deleteButton" onclick="deletePOHandler('products','${item[0]}','${item[1]}')">
                                        <i class="fa-solid fa-xmark"></i>
                                </div>

                            </div>
                            
                </div>`;
            }
            addHere.prepend(boxContainer);
        });
    }

}

let pageControllerCreater = ()=>{
    let title = document.title; 
    if(title.includes("Products")){
        sidePageCreator("products");
    }
    else if(title.includes("Offers")){
        sidePageCreator("offers");
    }
}
pageControllerCreater();

/* *//* Delete Products/Offers */
let deletePOHandler = (type,name,pieceOrDate)=>{
    let local = JSON.parse(localStorage.getItem(type));
    let newLocal = local.filter(item=> !(name===item[0] && pieceOrDate===item[1]));
    localStorage.setItem(type,JSON.stringify(newLocal))
    pageControllerCreater();
}


/* newLocal = local i local = local yap (üstte)  */

/* product ın delete si  */
/* offer ın delete si  */

/* offer ın editi  */


/* offer ın edit inin reducer/increaser ı  */

/* offer ın inspect i  */

/* offer ın inspect inin delete si  */
/* offer ın inspect inin add i  */

let adjusterHandler = (type,personName,personDate,prdName,prdPiece)=>{
    // console.log("type =",type);
    // console.log("personName =",personName);
    // console.log("personDate =",personDate);
    // console.log("prdName =",prdName);
    // console.log("prdPiece =",prdPiece);
    let piece = Number(prdPiece);
    if(type === "increase") piece += 1;
    else if(type === "decrease" && piece > 1) piece -= 1; 
    // console.log(piece);

    let incomeOffersArr = JSON.parse(localStorage.getItem("offers"));
    // console.log("incomeOffersArr =",incomeOffersArr);
    
    incomeOffersArr.forEach((person)=>{
        person[2].forEach((item)=>{
            if(person[0] === personName && person[1] === personDate && item[0] === prdName) item[1] = piece;
        })
    })
    
    localStorage.setItem("offers",JSON.stringify(incomeOffersArr));
    giveBody('offer','yes', personName, personDate);
};