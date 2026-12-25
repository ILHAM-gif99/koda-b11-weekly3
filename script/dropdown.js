const drop = document.getElementById("drop")
const dropProfil = document.getElementById("drop_profil")

drop.addEventListener("click", ()=>{
    if(dropProfil.getAttribute("class") === "drop-profil-none"){
        dropProfil.setAttribute("class","drop-profil")
    } else{
        dropProfil.setAttribute("class", "drop-profil-none")
    }
})