import { checkInputs } from "./checkInputs.js";
import { printResultsBlocks } from "./printResultsBlock.js";

export function checkForm(){
  const searchBtn = document.querySelector('.button_search');
  const resultsBlock = document.querySelector('.results_blocks');
  const dateInput = document.querySelector('input[type="date"]');
  const roverInput = document.querySelector('#search_rover');
  const cameraInput = document.querySelector('#search_camera');

  searchBtn.addEventListener('click', function(event){
    event.preventDefault();

    const selectedDate = dateInput.value;
    const selectedRover = roverInput.value;
    const selectedCamera = cameraInput.value;

    if(selectedDate === '' || new Date(selectedDate) > new Date()){
      console.log('Error date');
      dateInput.style.color = 'red';
      searchBtn.disabled = true;
      return;

    }else if(selectedRover === ''){
      console.log('Error rover');
      roverInput.style.color = 'red';
      searchBtn.disabled = true;
      return;

    }else if(selectedCamera === ''){
      console.log('Error camera');
      cameraInput.style.color = 'red';
      searchBtn.disabled = true;
      return;
    }

    // resultsBlock.innerHTML = `${selectedRover}, ${selectedCamera}, ${selectedDate}`;
    printResultsBlocks(selectedDate, selectedRover, selectedCamera);


  });




  checkInputs(dateInput);
  checkInputs(roverInput);
  checkInputs(cameraInput);
}