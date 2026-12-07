
  export function printData(data){
    const blockInfo = document.querySelector('.block_info');
    let solCount = data.photo_manifest.photos.slice(0,50);
    console.log(solCount)

    blockInfo.innerHTML = "";
    blockInfo.innerHTML =  ` <div class="details_blocks">
                            <div class="main_info">
                              <div class="data">Name: <span>${data.photo_manifest.name}</span></div>
                              <div class="data">Launch date: <span>${data.photo_manifest.launch_date}</span></div>
                              <div class="data">Landing date: <span>${data.photo_manifest.landing_date}</span></div>
                              <div class="data">Status: <span style="color: green;">${data.photo_manifest.status}</span></div>
                              <div class="data">Max sol: <span>${data.photo_manifest.max_sol}</span></div>
                              <div class="data">Max date: <span>${data.photo_manifest.max_date}</span></div>
                              <div class="data">Total photos: <span>${data.photo_manifest.total_photos}</span></div>
                            </div>

                            <div class="detail_info">
                              <h3>${data.photo_manifest.name} stats</h3>

                              <table>
                                <tr>
                                  <th>Sol</th>
                                  <th class="table_date">Earth Date</th>
                                  <th>Photos</th>
                                  <th>Cameras</th>
                                </tr>

                                ${solCount.map(item =>{
                                  return `<tr>
                                            <td>${item.sol}</td>
                                            <td >${item.earth_date}</td>
                                            <td>${item.total_photos}</td>
                                            <td class="cameras">${item.cameras.join(', ')}</td>
                                      </tr>`;
                                }).join('')}

                              </table>
                              </div>
                             </div>
                           `;

  }