let apiKey = "9eopa8ie1ssh";
let birds = [];

async function setup() {
  createCanvas(600,400);
  await getBirdData();


}

function draw(){
  background(220);

  for(let i=0;i<birds.length;i++){
    text(birds[i].comName,20,30+i*20);
  }
}

async function getBirdData() {
  let url = "https://api.ebird.org/v2/data/obs/geo/recent?lat=51.561131&lng=-0.173333&dist=2&back=2";
let response = await fetch(url,{
    headers:{
        "X-eBirdApiToken": apiKey
    }
});

  let data = await response.json();
  console.log(data);

  for (let i = 0; i < data.length; i++) {
    birds.push(data[i]);   // store every observation
  }
}