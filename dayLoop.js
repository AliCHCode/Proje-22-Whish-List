let dayNightSycle = ()=>{
    let button = document.querySelector(".lightButton");
    let head = document.querySelector("head");
    let loop = button.dataset.loop;
    let dayNightFunction = ()=>{
        let style = document.createElement("style");
        if(loop==="0"){
            style.innerHTML=`
                :root{
                    --dayWhite:#FFF9C4;
                    --dayBlue:#ffffffcc;
                }
                .backgroundImage{
                    background-image: url(./mainbackground2.jpg);
                }
                .dayButton{
                    z-index: -1;
                }
                .mainTitle{
                    color:var(--dayBlue);
                }
            `;
            loop = "1"
        }
        else{
            style.innerHTML=`
                :root{
                    --dayWhite:#ffffffcc;
                    --dayBlue:#2c3e50e0;
                }
                .backgroundImage{
                    background-image: url(./mainbackground.jpg);
                }
                .dayButton{
                    z-index: 1;
                }
                .mainTitle{
                    color:var(--dayBlue);
                }
            `;
            loop = "0"
        }; 
        head.appendChild(style);
    }
    button.removeEventListener("click",dayNightFunction)
    button.addEventListener("click",dayNightFunction)
}
dayNightSycle();