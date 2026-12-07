  export function printInputCameras() {
  const API_KEY = "mv_live_89330982f803d861162233f4925cda2bd53adb1b"; 
  const selectedRovers = document.getElementById('search_rover');

  selectedRovers.addEventListener('input', async function(event) {
    event.preventDefault();
    console.log(selectedRovers.value);

    try {
      const options = {
        headers: {
          "X-API-Key": API_KEY
        }
      };

      const response = await fetch(
         `https://api.marsvista.dev/api/v2/rovers/${selectedRovers.value}/cameras`,
        options
      );

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      const data = await response.json();
      const cameras = data.data;
      const selectCamera = document.querySelector('#search_camera');
      selectCamera.innerHTML = '<option value="" disabled selected>Choose a camera</option>';
      const namesCameras = cameras.forEach(camera =>{
        selectCamera.insertAdjacentHTML('beforeend', `<option value="${camera.id.toLowerCase()}">${camera.id}</option>`)
        console.log(camera.id);
      })
      console.log(cameras);

    } catch (error) {
      console.log(`Error: ${error.name}. Message: ${error.message}.`);
    }
  });
}