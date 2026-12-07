 import { printInputCameras } from "./printInputCameras.js";
 import { checkForm } from "./checkForm.js";

 export function aboutPage(){
   const blockInfo = document.querySelector('.block_info');
   blockInfo.innerHTML = `<div class="about_items">
                            <div class="search_block">
                              <h4>Querying by Earth Date</h4>
                              <form>
                                <input type="date" required name="date"></br>
                                <select id="search_rover" required name="rover">
                                  <option value="" disabled selected>Choose a rover</option>
                                  <option value="curiosity">Curiosity</option>
                                  <option value="opportunity">Opportunity</option>
                                  <option value="spirit">Spirit</option>
                                </select></br>

                                <select id="search_camera" required name="camera">
                                  <option value="" disabled selected>Choose a camera</option>
                                 
                                </select></br>

                                <button type="button" class="button_search">Search</button>

                              </form>
                            </div>

                            <div class="result_block">
                               <h4>See a photo of Mars for a specific date!</h4>
                            </div>





                          </div>`;



                        

printInputCameras();


checkForm();

   
  }