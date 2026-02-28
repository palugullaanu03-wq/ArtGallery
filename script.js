const artworks = [
{
id:1,
title:"Mona Lisa",
artist:"Leonardo da Vinci",
year:1503,
meaning:"Symbol of mystery and artistic perfection.",
image:"https://upload.wikimedia.org/wikipedia/commons/6/6a/Mona_Lisa.jpg"
},
{
id:2,
title:"The Starry Night",
artist:"Vincent van Gogh",
year:1889,
meaning:"Depicts emotional turbulence and beauty of night.",
image:"https://upload.wikimedia.org/wikipedia/commons/e/ea/The_Starry_Night.JPG"
},
{
id:3,
title:"The Persistence of Memory",
artist:"Salvador Dalí",
year:1931,
meaning:"Represents fluidity of time and memory.",
image:"https://upload.wikimedia.org/wikipedia/en/d/dd/The_Persistence_of_Memory.jpg"
},
{
id:4,
title:"The Scream",
artist:"Edvard Munch",
year:1893,
meaning:"Expression of anxiety and fear.",
image:"https://upload.wikimedia.org/wikipedia/commons/f/f4/The_Scream.jpg"
},
{
id:5,
title:"Girl with a Pearl Earring",
artist:"Johannes Vermeer",
year:1665,
meaning:"Captures beauty and subtle emotion.",
image:"https://upload.wikimedia.org/wikipedia/commons/d/d7/Meisje_met_de_parel.jpg"
},
{
id:6,
title:"The Night Watch",
artist:"Rembrandt",
year:1642,
meaning:"Dramatic use of light and shadow.",
image:"https://upload.wikimedia.org/wikipedia/commons/2/28/The_Nightwatch_by_Rembrandt.jpg"
},
{
id:7,
title:"The Kiss",
artist:"Gustav Klimt",
year:1908,
meaning:"Celebration of love and intimacy.",
image:"https://upload.wikimedia.org/wikipedia/commons/7/74/The_Kiss_-_Gustav_Klimt_-_Google_Cultural_Institute.jpg"
},
{
id:8,
title:"Guernica",
artist:"Pablo Picasso",
year:1937,
meaning:"Anti-war powerful political statement.",
image:"https://upload.wikimedia.org/wikipedia/en/7/74/PicassoGuernica.jpg"
},
{
id:9,
title:"American Gothic",
artist:"Grant Wood",
year:1930,
meaning:"Rural American life symbolism.",
image:"https://upload.wikimedia.org/wikipedia/commons/7/7f/Grant_Wood_-_American_Gothic_-_Google_Art_Project.jpg"
},
{
id:10,
title:"The Birth of Venus",
artist:"Sandro Botticelli",
year:1486,
meaning:"Symbol of divine beauty.",
image:"https://upload.wikimedia.org/wikipedia/commons/1/1c/Birth_of_Venus_Botticelli.jpg"
}
];

const gallery = document.getElementById("galleryContainer");

if(gallery){
artworks.forEach(art=>{
gallery.innerHTML += `
<div class="art-card slide-up">
<img src="${art.image}">
<div class="art-info">
<h3>${art.title}</h3>
<p>${art.artist} (${art.year})</p>
<button onclick="viewDetails(${art.id})">View Details</button>
</div>
</div>`;
});
}

function viewDetails(id){
localStorage.setItem("selectedArt",id);
window.location.href="details.html";
}
function validateForm() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {
        alert("Please fill all required fields.");
        return false;
    }

    alert("Message sent successfully!");
    return false; // prevent real submission (frontend only)
}

const detailsContainer=document.getElementById("detailsContainer");

if(detailsContainer){
const id=localStorage.getItem("selectedArt");
const art=artworks.find(a=>a.id==id);

detailsContainer.innerHTML=`
<div class="art-card fade-in">
<img src="${art.image}">
<div class="art-info">
<h2>${art.title}</h2>
<p><strong>Artist:</strong> ${art.artist}</p>
<p><strong>Year:</strong> ${art.year}</p>
<p><strong>Meaning:</strong> ${art.meaning}</p>
</div>
</div>`;
}