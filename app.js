let  input = document.getElementById("content");


 function showContent(){
    document.getElementById("content").classList.remove("hidden");
    document.getElementById("action-btn").classList.add("hidden");

    navigator.geolocation.getCurrentPosition((location) => {

    let {latitude , longitude} =  location.coords
      
    countryNameFoo(latitude , longitude)
      
      
  },  (err) => {input.innerHTML = err})   
      
}


  function countryNameFoo(lat , long) {
      
    fetch(`https://geocode.xyz/${lat},${long}?geoit=json&auth=172274200473401811666x42342`)
       .then(response => response.json())
       .then(result => {
        console.log(result);
        
       let { country, city: cityName, state: stateName } = result
        countryDetailFoo(country ,cityName , stateName)     
  }) 
};

function  countryDetailFoo(country ,cityName , stateName)  {
    
  let apiUrl = fetch(`https://restcountries.com/v3.1/name/${country}`)
    .then(function(result){
      return   result.json()

    })
    .then(function(result){
     
     let [{flags :{png} , capital :capitalName , borders : bordersName , population : populationNum ,  }] = result


      console.log(result , 'ibad');
     setUiFunction(
                    country,
                    cityName,
                    stateName || 'N/A',
                    capitalName,
                    bordersName ? bordersName.join(', ') : 'No borders',
                    populationNum,
                    png,
                );
      
    });
  }

  function setUiFunction(country, cityName, stateName , capitalName , bordersName , population , flag){
      input.innerHTML = `
        <img src=${flag} alt="Flag">
        <h2>${country}</h2>
        <div class="info infoContainer" >
          <div><span>city</span>${cityName}</div>
          <div><span>State / Region</span>${stateName}</div>
          <div><span>Capital</span>${capitalName}</div>
          <div><span>Population</span>${population}</div>
          <div><span>borders</span>${bordersName}</div>
        </div>`
  }