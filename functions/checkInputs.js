import { checkForm } from "./checkForm.js";
export function checkInputs(input){
   const searchBtn = document.querySelector('.button_search');
    input.addEventListener('input', function(){
      input.style.color = '';
      searchBtn.disabled = false;
    });
  }