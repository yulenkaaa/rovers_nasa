 import { printData } from "./printData.js";
 
 const API_KEY = "mv_live_89330982f803d861162233f4925cda2bd53adb1b"; 
 export async function getRoverData(roverName) {
    
    try{
        const options = {
          headers: {
          "X-API-Key": API_KEY
          }
        };

      const response = await fetch(`https://api.marsvista.dev/api/v1/manifests/${roverName}`, options);
      if(!response.ok){
        throw new Error(`HTTP error: ${response.status}`);
      }
    
      const data = await response.json();
      console.log(data);
      printData(data);

    


      

    }catch(error){
      console.log(`Error: ${error.error}. Message: ${error.message}.`)
    }
    

  
  }