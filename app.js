import { getRoverData } from "./functions/getRoverData.js";
import { aboutPage } from "./functions/aboutPage.js";

const listRovers = document.querySelector('.list_items');

  listRovers.addEventListener('click', function(event){
    
    event.preventDefault();
    if(event.target.matches('.item')){

      listRovers.querySelectorAll('.item').forEach(item => {
      item.style.fontWeight = "";
      item.style.color = "";
      });

      event.target.style.fontWeight = "bold";
      event.target.style.color = `rgb(303, 167, 110)`;
      
      try{
        const roverName = event.target.textContent.toLowerCase();
        if(roverName === 'about'){
          aboutPage();
        }else if(roverName === 'contacts'){
          event.target.style.color = "grey";
        }else{
          console.log(roverName);
          getRoverData(roverName);

        }
        

      }catch(error){
        console.log(error.name)

      }
      
    }
  })


  

 

 




 






 