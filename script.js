const tracks={
  "only-exception":{title:"The Only Exception",artist:"Paramore",id:"7JIuqL4ZqkpfGKQhYlrirs"},
  "serenata":{title:"Serenata Existencialista",artist:"O Grilo",id:"1tIJba7S9uHsNml4BqZrah"},
  "sailor-song":{title:"Sailor Song",artist:"Gigi Perez",id:"5pnDVg04hXwIJgxO84j1QH"}
};
const player=document.getElementById("spotify-player"),title=document.getElementById("track-title"),artist=document.getElementById("track-artist");
document.querySelectorAll(".track-option").forEach(button=>button.addEventListener("click",()=>{
  const track=tracks[button.dataset.track];if(!track)return;
  title.textContent=track.title;artist.textContent=track.artist;
  player.title=`${track.title}, de ${track.artist}, no Spotify`;
  player.src=`https://open.spotify.com/embed/track/${track.id}?utm_source=generator&theme=0`;
  document.querySelectorAll(".track-option").forEach(option=>{const selected=option===button;option.classList.toggle("active",selected);option.setAttribute("aria-pressed",String(selected));});
}));
document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener("click",event=>{
  const target=document.querySelector(link.getAttribute("href"));if(target){event.preventDefault();target.scrollIntoView({behavior:"smooth",block:"start"});}
}));
// Contador em tempo real desde 1º de março de 2026, às 20h (horário de Brasília).
const relationshipStart = new Date("2026-03-01T20:00:00-03:00").getTime();
const daysEl = document.getElementById("days-together");
const hoursEl = document.getElementById("hours-together");
const minutesEl = document.getElementById("minutes-together");
const secondsEl = document.getElementById("seconds-together");
function updateRelationshipCounter(){
  const elapsed = Math.max(0, Date.now() - relationshipStart);
  const totalSeconds = Math.floor(elapsed / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  if(daysEl) daysEl.textContent = days.toLocaleString("pt-BR");
  if(hoursEl) hoursEl.textContent = String(hours).padStart(2,"0");
  if(minutesEl) minutesEl.textContent = String(minutes).padStart(2,"0");
  if(secondsEl) secondsEl.textContent = String(seconds).padStart(2,"0");
}
updateRelationshipCounter();
setInterval(updateRelationshipCounter, 1000);

// Galeria: toque/clique em uma foto para ampliá-la.
const photoViewer = document.getElementById("photo-viewer");
const photoViewerImage = document.getElementById("photo-viewer-image");
const photoClose = document.querySelector(".photo-close");
document.querySelectorAll(".photo-tile").forEach(tile => tile.addEventListener("click", () => {
  photoViewerImage.src = tile.dataset.full;
  photoViewer.hidden = false;
  document.body.style.overflow = "hidden";
}));
function closePhotoViewer(){
  if(!photoViewer) return;
  photoViewer.hidden = true;
  photoViewerImage.src = "";
  document.body.style.overflow = "";
}
if(photoClose) photoClose.addEventListener("click", closePhotoViewer);
if(photoViewer) photoViewer.addEventListener("click", event => {
  if(event.target === photoViewer) closePhotoViewer();
});
document.addEventListener("keydown", event => {
  if(event.key === "Escape") closePhotoViewer();
});
