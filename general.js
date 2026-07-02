////////////////////////////////////////////////////
//control general de pagina principal
////////////////////////////////////////////////////



const btnAddTxt = document.getElementById("btnAddText");
const btnAddPageLink = document.getElementById("btnAddPageLink");
const btnAddVideoLink = document.getElementById("btnAddVideoLink");

const useText = document.getElementById("useText");
const usePageLink = document.getElementById("usePageLink");
const useVideoLink = document.getElementById("useVideoLink");


const btnRequirement_usePageLink = document.getElementById("requirement_btn_usePageLink");
const btnRequirement_useVideoLink = document.getElementById("requirement_btn_useVideoLink");

const amoutQuestionsLink = document.getElementById("requirement_usePageLink_numberq").textContent;
const amoutQuestionsVideo = document.getElementById("requirement_useVideoLink_numberq").textContent;


btnAddTxt.addEventListener("click", () => {
    usePageLink.style.display = "none";
    useVideoLink.style.display = "none";
    useText.style.display = "inline";   
})

btnAddPageLink.addEventListener("click", () => {
    usePageLink.style.display = "inline";
    useVideoLink.style.display = "none";
    useText.style.display = "none";   
})

btnAddVideoLink.addEventListener("click", () => {
    usePageLink.style.display = "none";
    useVideoLink.style.display = "inline";
    useText.style.display = "none";   
})