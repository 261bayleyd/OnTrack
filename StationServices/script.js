let stncode
async function fetchData() {
    try { 
    const response = await fetch("https://ontrackapi.261bayley.workers.dev/trains/json")    // check if the HTTP status code is 200
    if (!response.ok) {
    throw new Error(`HTTP error, Status: ${response.status}`)
    }
    const data = await response.json() // Parses JSON response body console.log(data) // can return data from here
    console.log(data)
    return data
    } catch (error) {
    console.error('Fetch failed:', error) // Handles network errors
    }
 }
async function Run(){
    let data = await fetchData()
    stncode = document.getElementById("stncode").value
    let trainsArray = []
    for (let trainNumber in data) {
        for (let train of data[trainNumber]){
            if (train.stations[stncode]){
                trainsArray.push(train)
            }
        }
    }
    console.log(trainsArray)
    trainsArray.sort((a, b) => {
        const timeA = new Date(a.stations[stncode]?.scheduled?.departure);
        const timeB = new Date(b.stations[stncode]?.scheduled?.departure);
        return timeA - timeB;
      });
    console.log(trainsArray)
    for (let i = 0; i<trainsArray.length; i++){
        let row = document.createElement("div")
        
    }
}