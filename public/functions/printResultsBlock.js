export async function printResultsBlocks(selectedDate, selectedRover, selectedCamera){
   const API_KEY = "mv_live_89330982f803d861162233f4925cda2bd53adb1b"; 
  const resultBlock = document.querySelector('.result_block');
  

  try{
    const options = {
       headers: {
          "X-API-Key": API_KEY
        }
    };

   const response = await fetch(
  `https://api.marsvista.dev/api/v2/photos?date_min=${selectedDate}&date_max=${selectedDate}&rovers=${selectedRover}&cameras=${selectedCamera}`,
  options
);

    if(!response.ok){
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();
    const photos = data.data;

    if(photos.length == 0){
      resultBlock.innerHTML = ` <h4>No photos for ${selectedDate} from the ${selectedCamera.toUpperCase()} camera.</br>Choose another camera.</h4>
                                `;
    }else{
      resultBlock.innerHTML = '';

      photos.forEach(photo => {
       
       const infos = photo.attributes;
       console.log(infos);
       const block = document.createElement('div');
       block.classList.add('block');

       block.innerHTML = `
                             <img src="${infos.images.full}" alt="image">
                             <p>${infos.title}</p>
                             <p>Earth Date: ${infos.earth_date}</p>
                            `;




       resultBlock.append(block);

      })
      

     
    }


  }catch(error){
    console.log(`Error: ${error.error}. Message: ${error.message}.`);
  }

}