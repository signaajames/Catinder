import './style.css'
import cat from './cat.jpg';
const app = document.querySelector('#app')



const card = document.createElement('div');
card.classList.add('cat-card');
card.innerHTML = /*html*/`
  <section class='profile'>
    <img src='' alt='smt' class='image'>
  </section>

  <section class='info'>
    <p class='name'>Please wait for everything to load..</p>
    <p class='add'><span style='font-weight: 500;' class='mainAdd'>address 123...</span> <span class='others'>123</span></p>
  </section>

  <section class='buttons'>
    
    <button class="decline">
      <svg id='declineBtn' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-x"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
    </button>

    <button class="accept">
      <svg id='acceptBtn' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-check"><polyline points="20 6 9 17 4 12"></polyline></svg>
    </button>

  </section>
`;


function reset() {
  document.querySelector('.image').src = '';
  document.querySelector('.name').innerHTML = 'asd';
  document.querySelector('.mainAdd').innerHTML = 'address 123';
  document.querySelector('.others').innerHTML = 'asd 123...';
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


document.querySelector('#app').innerHTML = /*html*/`
  <div id='sidebar'>
    <section id='userProfile'>
      <img id='userPfp' src="" alt="userPfp">
      <p class='nameUser'>Mug Cat</p>
      <svg id='i' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-info"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
    </section>
    
    <section id='cats'>
      <p class='tempMessage'>No cats</p>
    </section>
  </div>
`

const infoBtn = document.getElementById('i');

const popup = document.createElement('div');
popup.classList.add('popup');
popup.innerHTML = /*html*/`
  <button id="close-popup" style="float:right;background:none;border:none;color:white;font-size:20px;cursor:pointer;">&times;</button>
  <p>Made by Pgnop/Signaa James</p>
  <p>Stuff used:</p>
  <ul>
    <li>
      <a href="https://feathericons.com/" target="_blank" rel="noopener noreferrer">
        Feather Icons
      </a>
    </li>
    <li>
      <a href="https://cataas.com/" target="_blank" rel="noopener noreferrer">
        Catass API
      </a>
    </li>
    <li>
      <a href="https://tools.estevecastells.com/cat-name-api" target="_blank" rel="noopener noreferrer">
        Cat name API
      </a>
    </li>
    <li>
      <a href="https://testingbot.com/free-online-tools/random-address-generator" target="_blank" rel="noopener noreferrer">
        Address API
      </a>
    </li>
  </ul>
  <p>You can close this by pressing 'esc' on your keyboard or pressing the info button again.</p>
`;

document.body.appendChild(popup);

infoBtn.addEventListener('click', () => {
  popup.classList.toggle('active');
});

popup.addEventListener('click', (e) => {
  if (e.target.id === 'close-popup') {
    popup.classList.remove('active');
  }
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    popup.classList.remove('active');
  }
});


const help = document.createElement('div');
help.classList.add('help');
help.innerHTML = /*html*/`
  <p>Left arrow swipes left - Right arrow swipes right</p>
  <div class="arrow">
    <svg id='left' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-arrow-left"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
    <svg id='right' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="feather feather-arrow-right"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
  </div>
`

app.appendChild(help);

document.getElementById('userPfp').src = cat

const sidebar = document.getElementById('sidebar')
const catSidebar = document.getElementById('cats')

function createMatchCard(profile, name) {
  // Create a container for this specific card
  const matchCard = document.createElement('div');
  matchCard.classList.add('matchCard');

  // Add the inner HTML structure
  matchCard.innerHTML = /*html*/`
    <img src="" alt="pfp" class="cardPfp">
    <p class="cardName"></p>
  `;

  // ✅ Set data only inside this card
  matchCard.querySelector('.cardPfp').src = profile;
  matchCard.querySelector('.cardName').textContent = name;

  return matchCard;
}

app.appendChild(card)

const tempMessage = document.querySelector('.tempMessage');


let res ;
async function getCatImage() {
  try {
    console.log('trying to fetch image');
    const random = Date.now(); // or Math.random()
    res = await fetch(`https://cataas.com/cat?width=400&height=400&_=${random}`, {
      cache: "no-store"
    });
    console.log('Image fetched!');
    document.querySelector('.image').src = res.url;
  } catch (e) {
    console.log(e);
  }
}
let name ;
async function getCatName() {
  try {
    console.log('trying to fetch name')
    const res = await fetch('https://tools.estevecastells.com/api/cats/v1')
    console.log('Name fetched!')
    name = await res.json();
    document.querySelector('.name').innerHTML = name;
  } catch(e) {
    console.log(e)
  }
}
async function getAddress() {
  try {
    console.log('trying to fetch address')
    const res = await fetch('https://api.testingbot.com/v1/free-tools/random-address?country+us')
    console.log('Address fetched!')
    let data = await res.json()
    const parts = data.address.split(',')
    const trimmedArray = parts.map(item => item.trim());
    document.querySelector('.mainAdd').innerHTML = `${trimmedArray[1]}, US`
    document.querySelector('.others').innerHTML = ` ${trimmedArray[0]}`

    console.log(trimmedArray)
  } catch(e) {
    console.log(e)
  }
}
async function group() {
  try {
    await Promise.all([
      getCatImage(),
      getCatName(),
      getAddress()
    ]);
    console.log('All data fetched successfully!');
  } catch (e) {
    console.error('Something failed while fetching:', e);
  }
}
group()
async function declineAction() {
  card.classList.add('fade-out');
  await delay(300);
  reset()
  card.remove()
  await delay(100);
  console.log('Creating card')
  card.classList.remove('fade-out');
  app.appendChild(card)
  await delay(200);
  group();
}

let canPress = true;

async function acceptAction() {
  if (!res) {
    console.log("WAIT BRO")
    return;
  }
  card.classList.add('accept'); //Run animation

  await delay(300); //Create a delay of 0.3s
  reset() //After that 0.3s, run reset function
  card.remove() //Remove the card

  await delay(100); //Wait 0.1s
  console.log('Creating card') //Log creating card
  card.classList.remove('accept'); //Remove the anim

  app.appendChild(card) //Add the new card
  group(); //After the delay, get all the info

  
  tempMessage.remove() //Remove the "No cats" message
  catSidebar.appendChild(createMatchCard(res.url, name)) //Create match card
  
  await delay(200); //Create a delay
}


function lockPress() {
  if (!canPress) return false;
  canPress = false;
  return true;
}

function unlockPressAfter(ms) {
  setTimeout(() => canPress = true, ms);
}

async function handleAction(actionFn) {
  if (!lockPress()) return;
  try {
    await actionFn();
  } finally {
    unlockPressAfter(1000); // re-enable after 1s
  }
}

// Buttons
document.getElementById('declineBtn').addEventListener('mousedown', () => handleAction(declineAction));
document.getElementById('acceptBtn').addEventListener('mousedown', () => handleAction(acceptAction));

// Keys
window.addEventListener('keydown', (event) => {
  if (event.repeat) return;
  if (event.key === 'ArrowLeft') handleAction(declineAction);
  if (event.key === 'ArrowRight') handleAction(acceptAction);
});

