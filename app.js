const GEMS = [
 {id:1,name:"Bunkers del Carmel",category:"viewpoint",lat:41.4184,lng:2.1533,desc:"Sunset view over Barcelona",img:"https://source.unsplash.com/600x400/?barcelona,view"},
 {id:2,name:"El Born Courtyards",category:"walk",lat:41.3851,lng:2.1834,desc:"Hidden medieval alleys",img:"https://source.unsplash.com/600x400/?alley,old"},
 {id:3,name:"Horta Labyrinth",category:"nature",lat:41.4296,lng:2.1475,desc:"Old garden maze",img:"https://source.unsplash.com/600x400/?garden,labyrinth"},
 {id:4,name:"Poblenou Street Art",category:"art",lat:41.4022,lng:2.2045,desc:"Urban murals zone",img:"https://source.unsplash.com/600x400/?street-art"},
 {id:5,name:"Montjuïc Gardens",category:"nature",lat:41.3646,lng:2.1589,desc:"Quiet hidden gardens",img:"https://source.unsplash.com/600x400/?garden"}
];

let map;
let marker;
let selected = null;

const listEl = document.getElementById("list");
const detailsEl = document.getElementById("details");

function initMap(){
  map = L.map('map').setView([41.3874,2.1686], 12);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
}

function render(list){
  listEl.innerHTML = "";
  list.forEach(g=>{
    const div=document.createElement("div");
    div.className="card";
    div.innerHTML=`<b>${g.name}</b><br><small>${g.category}</small>`;
    div.onclick=()=>select(g);
    listEl.appendChild(div);
  });
}

function select(g){
  selected=g;

  if(marker) map.removeLayer(marker);
  marker = L.marker([g.lat,g.lng]).addTo(map);
  map.setView([g.lat,g.lng],13);

  detailsEl.innerHTML=`
    <h3>${g.name}</h3>
    <img src="${g.img}" style="width:100%;border-radius:10px"/>
    <p>${g.desc}</p>
    <button onclick="fav(${g.id})">❤️ Save</button>
  `;
}

function fav(id){
  let favs = JSON.parse(localStorage.getItem("favs")||"[]");
  if(!favs.includes(id)) favs.push(id);
  localStorage.setItem("favs",JSON.stringify(favs));
  alert("Saved!");
}

document.getElementById("randomBtn").onclick=()=>{
  select(GEMS[Math.floor(Math.random()*GEMS.length)]);
};

document.getElementById("filter").onchange=(e)=>{
  const v=e.target.value;
  render(v==="all"?GEMS:GEMS.filter(g=>g.category===v));
};

document.getElementById("search").oninput=(e)=>{
  const q=e.target.value.toLowerCase();
  render(GEMS.filter(g=>g.name.toLowerCase().includes(q)));
};

document.getElementById("modeBtn").onclick=()=>{
  document.body.classList.toggle("light");
};

initMap();
render(GEMS);
