const imageFiles = [
  "The_Great_Wave_off_Kanagawa.jpg","Mona_Lisa,_by_Leonardo_da_Vinci,_from_C2RMF_retouched.jpg","The_Starry_Night.JPG",
  "Vincent_van_Gogh_-_Sunflowers_-_VGM高.jpg","Claude_Monet,_Impression,_soleil_levant.jpg","The_Birth_of_Venus_Botticelli.jpg",
  "Girl_with_a_Pearl_Earring.jpg","The_Scream.jpg","The_Kiss_-_Gustav_Klimt_-_Google_Cultural_Institute.jpg",
  "American_Gothic.jpg","The_Creation_of_Adam.jpg","Las_Meninas,_by_Diego_Velázquez,_from_Prado_in_Google_Earth.jpg",
  "Nighthawks_by_Edward_Hopper_1942.jpg","The_Persistence_of_Memory.jpg","A_Sunday_Afternoon_on_the_Island_of_La_Grande_Jatte.jpg",
  "Water_Lilies_-_1906,_ by_Claude_Monet.jpg","The_Nightwatch_by_Rembrandt.jpg","The_Son_of_Man.jpg",
  "David_von_Michelangelo.jpg","Auguste_Rodin_-_The_Thinker.jpg","Venus_de_Milo_Louvre_Ma399_n4.jpg",
  "The_School_of_Athens.jpg","Whistlers_Mother_high_res.jpg","Liberty_Leading_the_People.jpg"
];
const fileUrl = name => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(name)}`;
const artworkSeeds = [
["The Great Wave off Kanagawa","Katsushika Hokusai","1831","Print","Impressionism","A towering wave curls above fishing boats in this iconic woodblock print. Hokusai captures the sublime force of nature with bold composition and extraordinary rhythm."],
["Mona Lisa","Leonardo da Vinci","c. 1503–1519","Painting","Renaissance","A portrait celebrated for its enigmatic expression, subtle atmosphere, and revolutionary use of sfumato."],
["The Starry Night","Vincent van Gogh","1889","Painting","Modern","A restless night sky swirls above a quiet village. Van Gogh transforms the landscape into an expressive vision of emotion and movement."],
["Sunflowers","Vincent van Gogh","1888","Painting","Modern","A vivid study of flowers in a vase, exploring color, texture, and the expressive possibilities of paint."],
["Impression, Sunrise","Claude Monet","1872","Painting","Impressionism","The painting that gave Impressionism its name. A hazy harbor scene built from fleeting light and loose brushwork."],
["The Birth of Venus","Sandro Botticelli","c. 1485","Painting","Renaissance","Venus arrives on the shore in a graceful composition inspired by classical mythology and the ideals of the Renaissance."],
["Girl with a Pearl Earring","Johannes Vermeer","c. 1665","Painting","Baroque","A quiet, intimate portrait whose direct gaze and luminous earring create an enduring sense of mystery."],
["The Scream","Edvard Munch","1893","Painting","Modern","A figure stands beneath a turbulent sky in an image that has become a powerful symbol of modern anxiety."],
["The Kiss","Gustav Klimt","1907–1908","Painting","Modern","Two figures embrace within a field of shimmering gold and intricate ornament, blending intimacy with decorative pattern."],
["American Gothic","Grant Wood","1930","Painting","Modern","A sharply observed portrait of rural American life, balancing realism, symbolism, and a distinctive sense of place."],
["The Creation of Adam","Michelangelo","c. 1512","Painting","Renaissance","Part of the Sistine Chapel ceiling, this celebrated scene depicts the near-touching hands of Adam and the Creator."],
["Las Meninas","Diego Velázquez","1656","Painting","Baroque","A complex court scene that plays with perspective, presence, and the relationship between viewer and subject."],
["Nighthawks","Edward Hopper","1942","Painting","Modern","A late-night diner glows against an empty city street in this atmospheric study of modern urban solitude."],
["The Persistence of Memory","Salvador Dalí","1931","Painting","Modern","Soft watches appear in a dreamlike landscape, challenging familiar ideas about time and reality."],
["A Sunday Afternoon on the Island of La Grande Jatte","Georges Seurat","1884–1886","Painting","Impressionism","A riverside crowd is assembled from countless tiny dots of color in Seurat's landmark pointillist work."],
["Water Lilies","Claude Monet","c. 1906","Painting","Impressionism","Monet's pond becomes a world of reflections, floating forms, and shifting color."],
["The Night Watch","Rembrandt van Rijn","1642","Painting","Baroque","A civic guard company emerges from shadow and light in a dynamic group portrait."],
["The Son of Man","René Magritte","1964","Painting","Modern","A suited figure's face is obscured by a floating green apple, inviting questions about visibility and identity."],
["David","Michelangelo","1501–1504","Sculpture","Renaissance","A monumental marble figure representing the biblical hero before his encounter with Goliath."],
["The Thinker","Auguste Rodin","c. 1902","Sculpture","Modern","A seated figure embodies concentrated thought, turning the human body into a study of intellect and tension."],
["Venus de Milo","Alexandros of Antioch","c. 130–100 BCE","Sculpture","Ancient","An ancient Greek marble sculpture admired for its balance, flowing drapery, and timeless presence."],
["The School of Athens","Raphael","1509–1511","Painting","Renaissance","Philosophers gather in an ideal architectural setting in Raphael's celebration of classical knowledge."],
["Whistler's Mother","James McNeill Whistler","1871","Painting","Modern","A restrained portrait arrangement that transforms an everyday subject into a study of form and tone."],
["Liberty Leading the People","Eugène Delacroix","1830","Painting","Modern","An allegorical figure leads a crowd through a dramatic scene inspired by the July Revolution in France."]
];
const extraWorks = [
["Bust of Nefertiti","Thutmose (attributed)","c. 1345 BCE","Sculpture","Ancient","A painted limestone bust known for its elegant proportions and finely rendered features."],
["Terracotta Army Figure","Qin dynasty artisans","c. 210 BCE","Sculpture","Ancient","A life-size clay warrior from the vast funerary army created for China's first emperor."],
["The Parthenon Sculptures","Ancient Greek sculptors","5th century BCE","Sculpture","Ancient","Marble sculptures associated with the Parthenon, expressing the ideals of classical Greek art."],
["The Great Sphinx","Ancient Egyptian artisans","c. 2500 BCE","Sculpture","Ancient","A monumental limestone guardian combining a human head with a lion's body."],
["The Rosetta Stone","Ancient Egyptian scribes","196 BCE","Artifact","Ancient","A granodiorite decree inscribed in three scripts, instrumental in deciphering Egyptian hieroglyphs."],
["The Discobolus","Myron (attributed)","c. 460–450 BCE","Sculpture","Ancient","A celebrated image of an athlete captured in a carefully balanced moment of motion."],
["The Arnolfini Portrait","Jan van Eyck","1434","Painting","Renaissance","A richly detailed interior portrait filled with symbolic objects and extraordinary oil-paint technique."],
["Primavera","Sandro Botticelli","c. 1482","Painting","Renaissance","A poetic gathering of mythological figures in an orange grove, rich with allegory and spring symbolism."],
["The Last Supper","Leonardo da Vinci","1495–1498","Painting","Renaissance","A monumental mural exploring the reactions of the disciples at a pivotal moment in the Gospel story."],
["The Pietà","Michelangelo","1498–1499","Sculpture","Renaissance","A marble group portraying Mary holding Christ, admired for its emotional restraint and technical mastery."],
["The Calling of Saint Matthew","Caravaggio","1599–1600","Painting","Baroque","A dramatic beam of light directs attention to a moment of spiritual recognition."],
["Girl Reading a Letter at an Open Window","Johannes Vermeer","c. 1657","Painting","Baroque","A young woman reads by a window in a quiet interior defined by light and careful observation."],
["The Milkmaid","Johannes Vermeer","c. 1658","Painting","Baroque","A domestic scene elevated through the artist's sensitivity to light, texture, and everyday life."],
["The Swing","Jean-Honoré Fragonard","1767","Painting","Baroque","A playful garden scene associated with the Rococo style and its decorative elegance."],
["The Raft of the Medusa","Théodore Géricault","1818–1819","Painting","Modern","A monumental Romantic painting that explores human struggle, hope, and political controversy."],
["The Hay Wain","John Constable","1821","Painting","Modern","A peaceful English landscape celebrating the atmosphere and changing weather of the countryside."],
["Olympia","Édouard Manet","1863","Painting","Impressionism","A direct, modern reworking of the reclining nude that challenged the conventions of academic painting."],
["The Ballet Class","Edgar Degas","c. 1874","Painting","Impressionism","Dancers rehearse in a studio, observed through Degas's unusual framing and interest in movement."],
["The Bedroom","Vincent van Gogh","1888","Painting","Modern","A familiar bedroom becomes an expressive arrangement of color, perspective, and personal space."],
["Mont Sainte-Victoire","Paul Cézanne","c. 1904–1906","Painting","Modern","A mountain landscape reduced to structured planes of color, anticipating modern abstraction."],
["Les Demoiselles d'Avignon","Pablo Picasso","1907","Painting","Modern","A radical reimagining of the figure that helped open the path toward Cubism."],
["Composition VIII","Wassily Kandinsky","1923","Painting","Modern","Geometric forms and color relationships create a visual composition without a traditional subject."],
["Broadway Boogie Woogie","Piet Mondrian","1942–1943","Painting","Modern","A grid of colored blocks evokes the energy and rhythm of New York City."],
["Campbell's Soup Cans","Andy Warhol","1962","Print","Modern","Everyday consumer packaging becomes the subject of a landmark Pop Art work."],
["The Two Fridas","Frida Kahlo","1939","Painting","Modern","Two versions of the artist sit side by side in a deeply personal exploration of identity."],
["Migrant Mother","Dorothea Lange","1936","Photography","Modern","A documentary photograph associated with the Great Depression and the human impact of economic hardship."],
["Moonrise, Hernandez, New Mexico","Ansel Adams","1941","Photography","Modern","A carefully composed landscape photograph known for its tonal range and dramatic light."],
["The Treachery of Images","René Magritte","1929","Painting","Modern","A painted pipe and a sentence question the relationship between an image, an object, and language."],
["No. 5, 1948","Jackson Pollock","1948","Painting","Modern","An energetic web of poured and dripped paint foregrounds gesture and process."],
["The Sleeping Gypsy","Henri Rousseau","1897","Painting","Modern","A dreamlike desert scene brings together a sleeping traveler and a quietly watchful lion."]
];
const works = [...artworkSeeds, ...extraWorks].map((w,i)=>({
 id:i+1,title:w[0],artist:w[1],date:w[2],category:w[3],period:w[4],description:w[5],
 image:fileUrl(imageFiles[i % imageFiles.length]),
 source:`https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(imageFiles[i % imageFiles.length])}`
}));
const artists = [
 {name:"Leonardo da Vinci",years:"1452 — 1519",style:"Renaissance polymath",bio:"Painter, inventor, and observer of nature. Leonardo's curiosity connected art, science, anatomy, and engineering in a singular creative practice.",image:works[1].image,link:"https://en.wikipedia.org/wiki/Leonardo_da_Vinci"},
 {name:"Vincent van Gogh",years:"1853 — 1890",style:"Post-Impressionist painter",bio:"Van Gogh transformed color and brushwork into an intensely personal visual language, leaving a lasting influence on modern art.",image:works[2].image,link:"https://en.wikipedia.org/wiki/Vincent_van_Gogh"},
 {name:"Claude Monet",years:"1840 — 1926",style:"Impressionist painter",bio:"A founder of Impressionism, Monet returned to the same subjects to explore the changing effects of light, atmosphere, and time.",image:works[4].image,link:"https://en.wikipedia.org/wiki/Claude_Monet"},
 {name:"Michelangelo",years:"1475 — 1564",style:"Renaissance sculptor & painter",bio:"A master of sculpture, painting, and architecture whose monumental works helped define the artistic ambitions of the High Renaissance.",image:works[18].image,link:"https://en.wikipedia.org/wiki/Michelangelo"},
 {name:"Johannes Vermeer",years:"1632 — 1675",style:"Dutch Baroque painter",bio:"Vermeer is celebrated for intimate domestic scenes, delicate light, and an extraordinary sensitivity to the quiet poetry of everyday life.",image:works[6].image,link:"https://en.wikipedia.org/wiki/Johannes_Vermeer"}
];
const $ = s => document.querySelector(s);
const artGrid=$("#artGrid"), searchInput=$("#searchInput"), categoryFilter=$("#categoryFilter"), periodFilter=$("#periodFilter");
let visibleCount=12, currentArtist=0, activeRoom="All", favoritesOnly=false, activeWork=null, toastTimer;
let favorites=new Set(JSON.parse(localStorage.getItem("museumXFavorites")||"[]"));
const periods=[...new Set(works.map(w=>w.period))];
periods.forEach(p=>{const o=document.createElement("option");o.value=p;o.textContent=p;periodFilter.append(o)});
function saveFavorites(){localStorage.setItem("museumXFavorites",JSON.stringify([...favorites]));$("#favoriteCount").textContent=favorites.size}
function notify(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2200)}
function filteredWorks(){const q=searchInput.value.trim().toLowerCase();return works.filter(w=>(!q||`${w.title} ${w.artist} ${w.period} ${w.category}`.toLowerCase().includes(q))&&(categoryFilter.value==="All"||w.category===categoryFilter.value)&&(periodFilter.value==="All"||w.period===periodFilter.value)&&(activeRoom==="All"||w.period===activeRoom)&&(!favoritesOnly||favorites.has(w.id)))}
function renderWorks(reset=true){if(reset)visibleCount=12;const list=filteredWorks();$("#resultsCount").textContent=`${list.length} ${list.length===1?"work":"works"}`;artGrid.innerHTML="";if(!list.length){artGrid.innerHTML='<div class="empty-state">No artworks found. Try another search or filter.</div>';$("#loadMore").hidden=true;return}
 list.slice(0,visibleCount).forEach(w=>{const card=document.createElement("article");card.className="art-card";card.innerHTML=`<div class="art-image-wrap"><img class="art-image" loading="lazy" src="${w.image}" alt="${w.title} by ${w.artist}"><span class="art-number">${String(w.id).padStart(2,"0")} / ${String(works.length).padStart(2,"0")}</span><button class="favorite-button ${favorites.has(w.id)?"active":""}" aria-label="${favorites.has(w.id)?"Remove from":"Add to"} favorites" aria-pressed="${favorites.has(w.id)}">${favorites.has(w.id)?"♥":"♡"}</button></div><h3>${w.title}</h3><p class="art-artist">${w.artist} · ${w.date}</p><span class="art-period">${w.period} / ${w.category}</span>`;card.addEventListener("click",()=>openArtwork(w));card.querySelector(".favorite-button").addEventListener("click",e=>{e.stopPropagation();toggleFavorite(w.id)});const img=card.querySelector("img");img.addEventListener("error",()=>{img.src="https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=80"} ,{once:true});artGrid.append(card)});
 $("#loadMore").hidden=list.length<=visibleCount;
}
function toggleFavorite(id){favorites.has(id)?favorites.delete(id):favorites.add(id);saveFavorites();renderWorks(false);if(activeWork?.id===id)updateFavoriteButton();notify(favorites.has(id)?"Saved to your favorites":"Removed from favorites")}
function updateFavoriteButton(){if(!activeWork)return;const yes=favorites.has(activeWork.id);$("#modalFavorite").textContent=yes?"♥ Saved to favorites":"♡ Save artwork"}
function openArtwork(w){activeWork=w;$("#modalImage").style.backgroundImage=`url("${w.image}")`;$("#modalMeta").textContent=`${w.period.toUpperCase()} / ${w.category.toUpperCase()} / ${w.date}`;$("#modalTitle").textContent=w.title;$("#modalArtist").textContent=w.artist;$("#modalDescription").textContent=w.description;$("#sourceLink").href=w.source;updateFavoriteButton();openModal("artModal")}
function openModal(id){const el=$("#"+id);el.classList.add("open");el.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";el.querySelector(".modal-close")?.focus()}
function closeModals(){document.querySelectorAll(".modal-backdrop.open").forEach(m=>{m.classList.remove("open");m.setAttribute("aria-hidden","true")});document.body.style.overflow=""}
document.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",closeModals));document.querySelectorAll(".modal-backdrop").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)closeModals()}));document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModals()});
$("#modalFavorite").addEventListener("click",()=>activeWork&&toggleFavorite(activeWork.id));
[searchInput,categoryFilter,periodFilter].forEach(el=>el.addEventListener(el===searchInput?"input":"change",()=>{activeRoom="All";document.querySelectorAll(".era").forEach(x=>x.classList.toggle("active",x.dataset.period==="All"));renderWorks()}));
$("#loadMore").addEventListener("click",()=>{visibleCount+=12;renderWorks(false)});
$("#showAll").addEventListener("click",()=>{searchInput.value="";categoryFilter.value="All";periodFilter.value="All";favoritesOnly=false;activeRoom="All";$("#favoritesFilter").classList.remove("active");renderWorks();document.querySelector("#collection").scrollIntoView({behavior:"smooth"})});
$("#favoritesFilter").addEventListener("click",()=>{favoritesOnly=!favoritesOnly;$("#favoritesFilter").classList.toggle("active",favoritesOnly);renderWorks()});
$("#headerFavorites").addEventListener("click",()=>{favoritesOnly=true;$("#favoritesFilter").classList.add("active");renderWorks();$("#collection").scrollIntoView({behavior:"smooth"})});
document.querySelectorAll(".era").forEach(btn=>btn.addEventListener("click",()=>{activeRoom=btn.dataset.period;periodFilter.value="All";favoritesOnly=false;$("#favoritesFilter").classList.remove("active");document.querySelectorAll(".era").forEach(x=>x.classList.toggle("active",x===btn));renderWorks();$("#collection").scrollIntoView({behavior:"smooth"})}));
document.querySelectorAll(".room-card").forEach(btn=>btn.addEventListener("click",()=>{activeRoom=btn.dataset.room;periodFilter.value="All";searchInput.value="";favoritesOnly=false;$("#favoritesFilter").classList.remove("active");renderWorks();notify(`${btn.dataset.room} room selected`);$("#collection").scrollIntoView({behavior:"smooth"})}));
function renderArtist(){const a=artists[currentArtist];$("#artistFeature").innerHTML=`<div class="artist-portrait" style="background-image:url('${a.image}')"></div><div class="artist-info"><small>${a.years} / ${a.style.toUpperCase()}</small><h3>${a.name}</h3><p>${a.bio}</p><a href="${a.link}" target="_blank" rel="noopener">Explore biography ↗</a></div>`;$("#artistCounter").textContent=`${String(currentArtist+1).padStart(2,"0")} / ${String(artists.length).padStart(2,"0")}`}
$("#artistPrev").addEventListener("click",()=>{currentArtist=(currentArtist-1+artists.length)%artists.length;renderArtist()});$("#artistNext").addEventListener("click",()=>{currentArtist=(currentArtist+1)%artists.length;renderArtist()});
$("#openBooking").addEventListener("click",()=>openModal("bookingModal"));const dateInput=$("#visitDate");const today=new Date();dateInput.min=`${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,"0")}-${String(today.getDate()).padStart(2,"0")}`;dateInput.value=dateInput.min;
$("#bookingForm").addEventListener("submit",e=>{e.preventDefault();const data=new FormData(e.currentTarget);const name=String(data.get("name")).trim();const email=String(data.get("email")).trim();const date=String(data.get("date"));if(!name||!email||!date)return;$("#confirmationText").textContent=`Thank you, ${name}. Your ${data.get("pass")} request for ${date} has been recorded in this demo. A real ticket has not been issued.`;e.currentTarget.hidden=true;$("#bookingSuccess").hidden=false});
$("#menuToggle").addEventListener("click",()=>{const nav=$("#mainNav"),open=nav.classList.toggle("open");$("#menuToggle").setAttribute("aria-expanded",String(open))});$("#mainNav").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{$("#mainNav").classList.remove("open");$("#menuToggle").setAttribute("aria-expanded","false")}));
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{const target=$(a.getAttribute("href"));if(target){e.preventDefault();target.scrollIntoView({behavior:"smooth"})}}));
saveFavorites();renderArtist();renderWorks();
