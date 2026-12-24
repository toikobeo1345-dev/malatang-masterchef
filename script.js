
"use strict";

/* =========================
   GAME SETTINGS
========================= */
const GAME_TIME = 90;
const STARTING_BUDGET = 2500;
const COOKING_DURATION = 4000;

const $ = id => document.getElementById(id);
const screens = ["startScreen", "howScreen", "gameScreen", "cookingScreen", "finishScreen", "perkScreen"];

function showScreen(id) {
  screens.forEach(screen => $(screen).classList.toggle("active", screen === id));
}

/* =========================
   INGREDIENTS
========================= */
const ingredients = [
  {id:"classic",name:"Classic Broth",category:"Broth",weight:250,cost:250,emoji:"🥣"},
  {id:"spicy",name:"Spicy Broth",category:"Broth",weight:250,cost:280,emoji:"🌶️"},
  {id:"beef",name:"Premium Beef",category:"Meat",weight:50,cost:350,emoji:"🥩"},
  {id:"pork",name:"Pork Belly",category:"Meat",weight:50,cost:280,emoji:"🥓"},
  {id:"chicken",name:"Chicken",category:"Meat",weight:60,cost:220,emoji:"🍗"},
  {id:"shrimp",name:"Shrimp",category:"Seafood",weight:50,cost:320,emoji:"🍤"},
  {id:"fishball",name:"Fish Balls",category:"Seafood",weight:60,cost:200,emoji:"🍥"},
  {id:"broccoli",name:"Broccoli",category:"Vegetables",weight:50,cost:100,emoji:"🥦"},
  {id:"cabbage",name:"Cabbage",category:"Vegetables",weight:50,cost:80,emoji:"🥬"},
  {id:"corn",name:"Corn",category:"Vegetables",weight:50,cost:100,emoji:"🌽"},
  {id:"enoki",name:"Enoki Mushrooms",category:"Vegetables",weight:40,cost:120,emoji:"🍄"},
  {id:"shiitake",name:"Shiitake Mushrooms",category:"Vegetables",weight:40,cost:140,emoji:"🍄"},
  {id:"ramen",name:"Ramen",category:"Noodles",weight:100,cost:180,emoji:"🍜"},
  {id:"glass",name:"Glass Noodles",category:"Noodles",weight:80,cost:160,emoji:"🍜"},
  {id:"udon",name:"Udon",category:"Noodles",weight:100,cost:190,emoji:"🍜"},
  {id:"peanut",name:"Peanut Sauce",category:"Sauces",weight:20,cost:100,emoji:"🥜"},
  {id:"chilioil",name:"Chili Oil",category:"Sauces",weight:15,cost:90,emoji:"🌶️"},
  {id:"garlic",name:"Garlic Sauce",category:"Sauces",weight:20,cost:100,emoji:"🧄"}
];

const categories = ["All","Broth","Meat","Seafood","Vegetables","Noodles","Sauces"];

/* =========================
   CUSTOMERS
========================= */
const customers = [
  {
    name:"Morgan",personality:"Noodle lover",message:"I love noodles, but I still need a little meat!",
    likes:["Noodles","Vegetables"],dislikes:["Too much meat"],
    wants:"Include noodles and at least one meat ingredient.",
    type:"noodle"
  },
  {
    name:"Alex",personality:"Spice fan",message:"The hotter, the better. Give me a spicy bowl!",
    likes:["Spicy Broth","Chili Oil"],dislikes:["Too bland"],
    wants:"Use spicy broth or chili oil.",
    type:"spice"
  },
  {
    name:"Taylor",personality:"Vegetarian",message:"Fresh vegetables make the best malatang.",
    likes:["Vegetables","Noodles"],dislikes:["Meat","Seafood"],
    wants:"Make a vegetarian bowl with at least three vegetable portions.",
    type:"vegetarian"
  },
  {
    name:"Jamie",personality:"Meat lover",message:"I came here for a hearty bowl of meat!",
    likes:["Meat"],dislikes:["Too many vegetables"],
    wants:"Add at least two meat portions.",
    type:"meat"
  },
  {
    name:"Lily",personality:"Seafood fan",message:"I want a taste of the ocean today!",
    likes:["Seafood","Vegetables"],dislikes:["Too much meat"],
    wants:"Include shrimp or fish balls.",
    type:"seafood"
  },
  {
    name:"William",personality:"Budget saver",message:"Make it delicious without wasting money.",
    likes:["Vegetables","Noodles"],dislikes:["Expensive extras"],
    wants:"Stay close to the spending target.",
    type:"budget"
  },
  {
    name:"Aria",personality:"Perfectionist",message:"A balanced bowl is a beautiful bowl.",
    likes:["Vegetables","Meat","Noodles"],dislikes:["One-sided bowls"],
    wants:"Include broth, noodles, vegetables and protein.",
    type:"balanced"
  },
  {
    name:"Vincent",personality:"Food critic",message:"Surprise me with a thoughtful combination.",
    likes:["Broth","Sauces"],dislikes:["Too few ingredients"],
    wants:"Use at least five different ingredients.",
    type:"critic"
  },
  {
    name:"Easy Eater",personality:"Easy-going",message:"Anything delicious is fine with me!",
    likes:["Everything"],dislikes:["Nothing"],
    wants:"Just make a tasty bowl.",
    type:"easy"
  }
];

/* =========================
   PERKS
========================= */
const perks = [
  {id:"extraTime",name:"Extra Time",rarity:"Common",description:"Add 30 seconds to your timer.",effect:"Gain 30 seconds immediately."},
  {id:"timeFreeze",name:"Time Freeze",rarity:"Rare",description:"Stop the timer for 15 seconds.",effect:"Freeze the timer for 15 seconds."},
  {id:"quickHands",name:"Quick Hands",rarity:"Rare",description:"Gain 10 seconds whenever you add an ingredient.",effect:"Every ingredient you add gives 10 seconds."},
  {id:"discount",name:"Discount Card",rarity:"Rare",description:"All ingredients cost 15% less this round.",effect:"Pay 15% less for ingredients."},
  {id:"cashback",name:"Cashback",rarity:"Common",description:"Get 20% of your spending back after serving.",effect:"Refund 20% of your spending after serving."},
  {id:"goldenWallet",name:"Golden Wallet",rarity:"Epic",description:"Gain 500 extra coins this round.",effect:"Add 500 coins to your spending allowance."},
  {id:"doublePortion",name:"Double Portion",rarity:"Epic",description:"Every ingredient gives double its normal weight.",effect:"Double the weight of every ingredient."},
  {id:"freeIngredient",name:"Free Ingredient",rarity:"Common",description:"Your next ingredient is completely free.",effect:"Your next ingredient costs zero coins."},
  {id:"ingredientMaster",name:"Ingredient Master",rarity:"Rare",description:"Vegetables cost 50% less this round.",effect:"Vegetables cost half price."},
  {id:"perfectBroth",name:"Perfect Broth",rarity:"Epic",description:"Broth preference bonuses are doubled.",effect:"Double your broth preference bonus."},
  {id:"easyEater",name:"Easy Eater",rarity:"Common",description:"Replace your customer with an easy-going one.",effect:"Change the current customer to Easy Eater."},
  {id:"customerHint",name:"Customer Hint",rarity:"Common",description:"Reveal an extra hint about your customer.",effect:"Reveal a useful customer hint."},
  {id:"secondChance",name:"Second Chance",rarity:"Epic",description:"Ignore one customer preference penalty.",effect:"Cancel one preference penalty."},
  {id:"happyCustomer",name:"Happy Customer",rarity:"Rare",description:"Add one point to your final score.",effect:"Gain +1 final score."},
  {id:"scoreBooster",name:"Score Booster",rarity:"Legendary",description:"Add 0.5 to your final score.",effect:"Gain +0.5 final score."},
  {id:"luckyBowl",name:"Lucky Bowl",rarity:"Legendary",description:"A 25% chance to gain one extra point.",effect:"25% chance of +1 final score."}
];

/* =========================
   GAME STATE
========================= */
let round = 1;
let target = 1500;
let spent = 0;
let allowance = STARTING_BUDGET;
let timeLeft = GAME_TIME;
let basket = {};
let currentCustomer = null;
let currentCategory = "All";
let inventory = [];
let activeEffects = new Set();
let timerInterval = null;
let cookingInterval = null;
let frozenUntil = 0;
let roundFinished = false;
let lastScore = 0;
let pendingOutcome = "pass";
let retrying = false;

/* =========================
   HELPERS
========================= */
function randomInt(min,max) {
  return Math.floor(Math.random() * (max-min+1)) + min;
}
function money(value) {
  return Math.round(value).toLocaleString("en-US");
}
function getIngredient(id) {
  return ingredients.find(item => item.id === id);
}
function basketItems() {
  return Object.entries(basket).filter(([,quantity]) => quantity > 0);
}
function countCategory(category) {
  return basketItems().reduce((sum,[id,qty]) => {
    return sum + (getIngredient(id).category === category ? qty : 0);
  },0);
}
function totalItems() {
  return basketItems().reduce((sum,[,qty]) => sum + qty,0);
}
function totalWeight() {
  return basketItems().reduce((sum,[id,qty]) => {
    const item = getIngredient(id);
    const multiplier = activeEffects.has("doublePortion") ? 2 : 1;
    return sum + item.weight * qty * multiplier;
  },0);
}
function actualCost(item) {
  let cost = item.cost;
  if (activeEffects.has("discount")) cost *= .85;
  if (activeEffects.has("ingredientMaster") && item.category === "Vegetables") cost *= .5;
  return Math.round(cost);
}
function isActive(id) {
  return activeEffects.has(id);
}


/* =========================
   SOUND EFFECTS
   Sounds are generated in the browser; no audio files are needed.
========================= */
let audioContext = null;
let soundEnabled = true;
let soundLoopInterval = null;

function getAudioContext() {
  if (!soundEnabled) return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioContext) audioContext = new AudioContextClass();
  if (audioContext.state === "suspended") audioContext.resume();
  return audioContext;
}

function playTone(frequency = 440, duration = 0.1, type = "sine", volume = 0.045, slideTo = null) {
  const context = getAudioContext();
  if (!context) return;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const now = context.currentTime;
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, now);
  if (slideTo) oscillator.frequency.exponentialRampToValueAtTime(Math.max(1, slideTo), now + duration);
  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(now);
  oscillator.stop(now + duration);
}

function playSound(kind) {
  if (!soundEnabled) return;
  if (kind === "add") {
    playTone(520, .08, "triangle", .035, 760);
    playTone(780, .06, "sine", .018, 980);
  } else if (kind === "remove") {
    playTone(360, .11, "triangle", .035, 220);
  } else if (kind === "serve") {
    playTone(440, .13, "sine", .04, 660);
    setTimeout(() => playTone(660, .18, "sine", .04, 880), 100);
  } else if (kind === "complete") {
    playTone(523, .16, "sine", .045);
    setTimeout(() => playTone(659, .16, "sine", .045), 130);
    setTimeout(() => playTone(784, .25, "sine", .05), 260);
  } else if (kind === "perk") {
    playTone(660, .1, "triangle", .04, 880);
    setTimeout(() => playTone(990, .16, "sine", .04), 100);
  } else if (kind === "bubble") {
    playTone(115 + Math.random() * 65, .12, "sine", .012, 75);
  }
}

function startCookingSound() {
  stopCookingSound();
  if (!soundEnabled) return;
  playSound("serve");
  soundLoopInterval = setInterval(() => playSound("bubble"), 650);
}

function stopCookingSound() {
  if (soundLoopInterval) {
    clearInterval(soundLoopInterval);
    soundLoopInterval = null;
  }
}

function updateSoundButtons() {
  ["soundToggle", "cookingSoundToggle"].forEach(id => {
    const button = $(id);
    if (!button) return;
    button.textContent = soundEnabled ? "Sound: ON" : "Sound: OFF";
    button.setAttribute("aria-pressed", String(soundEnabled));
    button.title = soundEnabled ? "Mute sound" : "Turn sound on";
  });
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  updateSoundButtons();
  if (soundEnabled) {
    getAudioContext();
    playTone(600, .1, "sine", .025, 800);
    if ($("cookingScreen").classList.contains("active")) {
      soundLoopInterval = setInterval(() => playSound("bubble"), 650);
    }
  } else {
    stopCookingSound();
  }
}

/* =========================
   CUSTOMER AND ROUND SETUP
========================= */
function chooseCustomer() {
  const previous = currentCustomer?.name;
  let options = customers.filter(c => c.name !== previous);
  currentCustomer = options[randomInt(0,options.length-1)];
  renderCustomer();
}

const customerMoodFaces = {
  neutral: "🙂", happy: "😊", excited: "🤩", surprised: "😮",
  disappointed: "😕", angry: "😠"
};

function pickLine(lines) {
  return lines[Math.floor(Math.random() * lines.length)];
}

function setCustomerReaction(message, mood = "neutral") {
  const reaction = $("customerReaction");
  if (!reaction) return;
  const moodNames = {
    neutral: "Thinking", happy: "Happy", excited: "Excited",
    surprised: "Surprised", disappointed: "Disappointed", angry: "Unhappy"
  };
  reaction.className = `customer-reaction mood-${mood}`;
  $("customerMood").textContent = `${customerMoodFaces[mood] || "🙂"} ${moodNames[mood] || "Thinking"}`;
  $("customerDialogue").textContent = message;

  const portrait = $("customerPortrait");
  portrait.textContent = customerMoodFaces[mood] || currentCustomer.name.charAt(0);
  portrait.classList.remove("react-pop");
  void portrait.offsetWidth;
  portrait.classList.add("react-pop");
}

function setFinishReaction(message, mood = "neutral") {
  const panel = $("finishReaction");
  if (!panel) return;
  const moodNames = {
    neutral: "Customer reaction", happy: "Happy customer", excited: "Amazing!",
    disappointed: "Disappointed", angry: "Unhappy customer"
  };
  panel.className = `finish-reaction mood-${mood}`;
  $("finishReactionMood").textContent = `${customerMoodFaces[mood] || "🙂"} ${moodNames[mood] || "Customer reaction"}`;
  $("finishReactionText").textContent = message;
}

function renderCustomer() {
  $("customerPortrait").textContent = currentCustomer.name.charAt(0);
  $("customerName").textContent = currentCustomer.name;
  $("customerPersonality").textContent = currentCustomer.personality;
  $("customerMessage").textContent = currentCustomer.message;
  $("customerLikes").textContent = currentCustomer.likes.join(", ");
  $("customerDislikes").textContent = currentCustomer.dislikes.join(", ");
  $("customerWants").textContent = currentCustomer.wants;

  const greetings = {
    noodle: ["Please make noodles the star of the bowl. A little meat is welcome, too!", "I'm in the mood for a noodle-packed malatang!"],
    spice: ["I hope you've got something spicy ready for me!", "Bring on the heat. I can handle it!"],
    vegetarian: ["Fresh vegetables, please. Keep meat and seafood out of my bowl.", "I'm looking for a colorful vegetarian bowl today!"],
    meat: ["I'm hungry! Give me a hearty serving of meat.", "Make this bowl filling. I love a good protein-rich malatang!"],
    seafood: ["Seafood is what I'm craving today!", "A little ocean flavor would make my day."],
    budget: ["Let's make every coin count. Tasty doesn't have to mean expensive!", "A clever, affordable bowl is the goal."],
    balanced: ["A little bit of everything makes a great bowl.", "Give me a balanced mix of broth, noodles, vegetables and protein."],
    critic: ["I'll be paying attention to the details. Surprise me!", "Show me a thoughtful combination with plenty of variety."],
    easy: ["I'm easy to please. Just make something delicious!", "No pressure, chef. I'm happy to try your creation!"]
  };
  setCustomerReaction(pickLine(greetings[currentCustomer.type] || greetings.easy), "neutral");
}

function reactToIngredient(item) {
  const c = currentCustomer;
  const count = totalItems();
  let lines = null;
  let mood = "happy";

  if (c.type === "vegetarian" && ["Meat", "Seafood"].includes(item.category)) {
    mood = "angry";
    lines = ["Oh no! I asked for a vegetarian bowl. Please don't add that!", "That's not vegetarian. Can we keep my bowl meat-free?"];
  } else if (c.type === "noodle" && item.category === "Noodles") {
    mood = "excited";
    lines = ["Yes! Noodles are exactly what I wanted!", "Now we're talking. Keep those noodles coming!", "Perfect choice. I love a good noodle base!"];
  } else if (c.type === "noodle" && item.category === "Meat" && count >= 4) {
    mood = "disappointed";
    lines = ["That's getting a little too meaty. Remember, I'm a noodle lover!", "More meat? I hope the noodles don't get crowded out."];
  } else if (c.type === "spice" && ["spicy", "chilioil"].includes(item.id)) {
    mood = "excited";
    lines = ["That's the heat I'm looking for!", "Excellent! Turn up the spice!", "Now this bowl has some fire!"];
  } else if (c.type === "meat" && item.category === "Meat") {
    mood = "excited";
    lines = ["Great choice! That's a proper hearty ingredient.", "More protein? You know what I like!", "This is shaping up to be a satisfying bowl!"];
  } else if (c.type === "seafood" && item.category === "Seafood") {
    mood = "excited";
    lines = ["Fresh seafood! That's just what I wanted.", "Wonderful choice. I love seafood in my malatang!"];
  } else if (c.type === "budget" && spent > target) {
    mood = "disappointed";
    lines = ["Careful with the spending, chef. We're over the target now.", "That looks tasty, but please keep an eye on the budget!"];
  } else if (c.type === "balanced" && count >= 4) {
    mood = "happy";
    lines = ["I like the variety. This bowl is coming together!", "Nice balance so far. Keep mixing those categories!"];
  } else if (count === 1) {
    mood = "surprised";
    lines = ["A promising start! What else are you adding?", "Interesting choice. Let's see how the bowl develops!"];
  } else if (count % 2 === 0) {
    mood = "happy";
    lines = ["This is coming together nicely!", "Good choice, chef. Keep going!", "I'm curious to see the final combination!"];
  }

  if (lines) setCustomerReaction(pickLine(lines), mood);
}

function resetRound(retry = false) {
  clearInterval(timerInterval);
  clearInterval(cookingInterval);
  basket = {};
  spent = 0;
  allowance = STARTING_BUDGET + (isActive("goldenWallet") ? 500 : 0);
  timeLeft = GAME_TIME;
  frozenUntil = 0;
  roundFinished = false;
  retrying = retry;

  if (!retry) {
    target = randomInt(1000,2000);
    chooseCustomer();
    activeEffects = new Set();
  } else {
    // Keep the same target and customer on a failed attempt.
    activeEffects.clear();
  }

  $("roundNumber").textContent = round;
  $("targetAmount").textContent = money(target);
  $("timer").textContent = "1:30";
  $("timerCard").classList.remove("warning");
  renderShop();
  renderBasket();
  renderPerks();
  updateStats();
  startTimer();
  showScreen("gameScreen");
}

function startGame() {
  round = 1;
  activeEffects.clear();
  resetRound(false);
}

/* =========================
   SHOP
========================= */
function renderCategories() {
  $("shopCategories").innerHTML = "";
  categories.forEach(category => {
    const button = document.createElement("button");
    button.className = "category-tab" + (currentCategory === category ? " active" : "");
    button.textContent = category;
    button.addEventListener("click",() => {
      currentCategory = category;
      renderShop();
    });
    $("shopCategories").appendChild(button);
  });
}

function renderShop() {
  renderCategories();
  $("shop").innerHTML = "";

  const visible = ingredients.filter(item =>
    currentCategory === "All" || item.category === currentCategory
  );

  visible.forEach(item => {
    const price = actualCost(item);
    const card = document.createElement("article");
    card.className = "ingredient-card";
    card.innerHTML = `
      <h4>${item.emoji} ${item.name}</h4>
      <p>${item.weight} g per portion · ${item.category}</p>
      <div class="ingredient-bottom">
        <b>${money(price)} coins</b>
        <button class="add-button">+ Add</button>
      </div>
    `;
    card.querySelector("button").addEventListener("click", event => addIngredient(item.id, event.currentTarget));
    $("shop").appendChild(card);
  });
}

function addIngredient(id, sourceElement = null) {
  if (roundFinished) return;
  const item = getIngredient(id);
  let price = actualCost(item);

  if (isActive("freeIngredient")) {
    price = 0;
    activeEffects.delete("freeIngredient");
  }

  if (spent + price > allowance) {
    $("challengeHint").textContent = "Not enough budget! Remove an ingredient or choose something cheaper.";
    return;
  }

  spent += price;
  basket[id] = (basket[id] || 0) + 1;
  playSound("add");

  if (isActive("quickHands")) {
    timeLeft += 10;
  }

  renderBasket(id, sourceElement);
  updateStats();
  renderPerks();
  reactToIngredient(item);
}

function removeIngredient(id) {
  if (!basket[id]) return;
  const item = getIngredient(id);
  const refund = actualCost(item);
  basket[id]--;
  spent = Math.max(0,spent-refund);
  if (basket[id] <= 0) delete basket[id];
  playSound("remove");
  renderBasket();
  updateStats();
  setCustomerReaction(pickLine(["Changing your mind? That's okay. Let's make this bowl just right.", "Taking that one out? I'm interested to see what you choose instead.", "No problem, chef. You can still adjust the recipe!"]), "neutral");
}

function renderBasket(dropId = null, sourceElement = null) {
  const items = basketItems();
  $("basket").innerHTML = "";

  if (!items.length) {
    $("basket").innerHTML = '<p class="empty-basket">Your bowl is empty. Add something delicious!</p>';
  }

  items.forEach(([id,quantity]) => {
    const item = getIngredient(id);
    const row = document.createElement("div");
    row.className = "basket-row";
    row.innerHTML = `
      <div><strong>${item.emoji} ${item.name} × ${quantity}</strong>
      <small>${item.weight * quantity} g · ${money(actualCost(item)*quantity)} coins</small></div>
      <button class="discard-button">Remove 1</button>
    `;
    row.querySelector("button").addEventListener("click",() => removeIngredient(id));
    $("basket").appendChild(row);
  });

  $("bowlCount").textContent = `${totalItems()} items`;
  $("basketCount").textContent = totalItems();
  $("ingredientCount").textContent = `${totalItems()} added`;
  $("totalWeight").textContent = `${totalWeight()} g`;
  $("bowlCost").textContent = `${money(spent)} coins`;
  $("bowlToppings").innerHTML = "";

  let newestTopping = null;
  items.forEach(([id, quantity]) => {
    const item = getIngredient(id);
    for (let i = 0; i < quantity && $("bowlToppings").children.length < 30; i++) {
      const topping = document.createElement("span");
      topping.className = "topping-piece";
      topping.textContent = item.emoji;
      topping.title = item.name;
      $("bowlToppings").appendChild(topping);
      if (id === dropId && i === quantity - 1) newestTopping = topping;
    }
  });

  if (dropId && newestTopping) animateIngredientDrop(dropId, newestTopping, sourceElement);
  $("serveButton").disabled = totalItems() === 0;
}

function animateIngredientDrop(id, landingTopping, sourceElement = null) {
  const item = getIngredient(id);
  const bowl = document.querySelector(".bowl-visual");
  if (!bowl || !landingTopping) return;

  // Keep the final ingredient hidden until the falling piece reaches the bowl.
  landingTopping.classList.add("topping-arriving");

  const bowlRect = bowl.getBoundingClientRect();
  const startRect = sourceElement
    ? sourceElement.getBoundingClientRect()
    : bowlRect;

  const fallingPiece = document.createElement("span");
  fallingPiece.className = "ingredient-drop";
  fallingPiece.textContent = item.emoji;
  fallingPiece.setAttribute("aria-hidden", "true");
  document.body.appendChild(fallingPiece);

  const startX = startRect.left + startRect.width / 2;
  const startY = sourceElement
    ? startRect.top + startRect.height / 2
    : bowlRect.top - 35;
  const endX = bowlRect.left + bowlRect.width / 2;
  const endY = bowlRect.top + bowlRect.height * 0.52;

  fallingPiece.style.left = `${startX}px`;
  fallingPiece.style.top = `${startY}px`;

  const deltaX = endX - startX;
  const deltaY = endY - startY;

  const animation = fallingPiece.animate([
    {
      transform: "translate(-50%, -50%) scale(.55) rotate(-22deg)",
      opacity: 0
    },
    {
      transform: `translate(calc(-50% + ${deltaX * 0.18}px), calc(-50% + ${deltaY * 0.22}px)) scale(1.12) rotate(12deg)`,
      opacity: 1,
      offset: 0.22
    },
    {
      transform: `translate(calc(-50% + ${deltaX * 0.72}px), calc(-50% + ${deltaY * 0.78}px)) scale(1) rotate(-12deg)`,
      opacity: 1,
      offset: 0.78
    },
    {
      transform: `translate(calc(-50% + ${deltaX}px), calc(-50% + ${deltaY}px)) scale(.88) rotate(8deg)`,
      opacity: 1
    }
  ], {
    duration: 680,
    easing: "cubic-bezier(.22,.75,.28,1)",
    fill: "forwards"
  });

  animation.onfinish = () => {
    fallingPiece.remove();
    landingTopping.classList.remove("topping-arriving");
    landingTopping.classList.add("topping-landed");
    window.setTimeout(() => landingTopping.classList.remove("topping-landed"), 280);
  };
}

/* =========================
   STATS AND TIMER
========================= */
function updateStats() {
  $("budget").textContent = money(spent);
  $("spendingProgressText").textContent = `${money(spent)} / ${money(target)} coins`;
  $("spendingProgress").style.width = `${Math.min(100,spent/target*100)}%`;

  if (spent > target) {
    $("challengeHint").textContent = "You are over your target! You can still serve, but you lose the spending bonus.";
  } else if (spent >= target * .9) {
    $("challengeHint").textContent = "Excellent! You are very close to your spending target.";
  } else {
    $("challengeHint").textContent = "Get close to the target without going over!";
  }

  $("timer").textContent = `${Math.floor(timeLeft/60)}:${String(timeLeft%60).padStart(2,"0")}`;
  $("timerCard").classList.toggle("warning",timeLeft <= 15);
}

function startTimer() {
  timerInterval = setInterval(() => {
    if (roundFinished) return;
    if (Date.now() < frozenUntil) {
      $("timer").textContent = "FROZEN";
      return;
    }
    timeLeft--;
    updateStats();
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      if (totalItems() > 0) beginCooking(true);
      else finishEmptyBowl();
    }
  },1000);
}

/* =========================
   PERK INVENTORY
========================= */
function renderPerks() {
  $("perkInventory").textContent = inventory.length
    ? `${inventory.length} saved perk${inventory.length === 1 ? "" : "s"}`
    : "No perks yet";

  $("perkButtons").innerHTML = "";

  inventory.forEach((perk,index) => {
    const button = document.createElement("button");
    button.className = "perk-use";
    button.textContent = `${perk.name} · ${perk.rarity}`;
    button.title = perk.description;
    button.addEventListener("click",() => activatePerk(index));
    $("perkButtons").appendChild(button);
  });
}

function activatePerk(index) {
  const perk = inventory[index];
  if (!perk || roundFinished) return;

  const timedOrRound = [
    "quickHands","discount","doublePortion","ingredientMaster","perfectBroth",
    "cashback","goldenWallet"
  ];

  if (timedOrRound.includes(perk.id) && activeEffects.has(perk.id)) {
    $("challengeHint").textContent = "That perk is already active this round.";
    return;
  }

  inventory.splice(index,1);
  const id = perk.id;

  switch(id) {
    case "extraTime":
      timeLeft += 30;
      break;
    case "timeFreeze":
      frozenUntil = Date.now() + 15000;
      break;
    case "quickHands":
    case "discount":
    case "doublePortion":
    case "ingredientMaster":
    case "perfectBroth":
    case "cashback":
    case "goldenWallet":
      activeEffects.add(id);
      if (id === "goldenWallet") allowance += 500;
      renderShop();
      break;
    case "freeIngredient":
      activeEffects.add(id);
      break;
    case "easyEater":
      currentCustomer = customers.find(c => c.type === "easy");
      renderCustomer();
      break;
    case "customerHint":
      $("customerWants").textContent += " Hint: Check the customer's likes and dislikes carefully.";
      break;
    case "secondChance":
    case "happyCustomer":
    case "scoreBooster":
    case "luckyBowl":
      activeEffects.add(id);
      break;
  }

  renderPerks();
  renderBasket();
  updateStats();
  $("challengeHint").textContent = `${perk.name} activated!`;
}

/* =========================
   SCORING
========================= */
function calculateScore() {
  const c = currentCustomer;
  const items = basketItems();
  const categoriesUsed = new Set(items.map(([id]) => getIngredient(id).category));
  const brothUsed = items.some(([id]) => getIngredient(id).category === "Broth");

  let preference = 0;
  let penalty = 0;
  let balance = 0;
  let request = 0;
  let spendingBonus = 0;

  const meat = countCategory("Meat");
  const seafood = countCategory("Seafood");
  const vegetables = countCategory("Vegetables");
  const noodles = countCategory("Noodles");

  if (c.type === "noodle") {
    preference += noodles * 0.65;
    preference += vegetables * 0.25;
    if (meat >= 1) request += 1;
    if (meat >= 4) penalty += 1.2;
  }
  if (c.type === "spice") {
    if (items.some(([id]) => ["spicy","chilioil"].includes(id))) preference += 2;
    if (items.some(([id]) => id === "chilioil")) preference += 0.7;
  }
  if (c.type === "vegetarian") {
    preference += vegetables * 0.55 + noodles * 0.2;
    if (meat + seafood > 0) penalty += 4;
    if (vegetables >= 3 && meat + seafood === 0) request += 1.5;
  }
  if (c.type === "meat") {
    preference += meat * 0.7;
    if (meat >= 2) request += 1.5;
    if (vegetables >= 5) penalty += 0.5;
  }
  if (c.type === "seafood") {
    preference += seafood * 1.1;
    if (items.some(([id]) => ["shrimp","fishball"].includes(id))) request += 1.2;
    if (meat >= 4) penalty += 0.8;
  }
  if (c.type === "budget") {
    preference += vegetables * 0.3 + noodles * 0.25;
  }
  if (c.type === "balanced") {
    if (brothUsed) balance += 0.5;
    if (noodles > 0) balance += 0.7;
    if (vegetables > 0) balance += 0.7;
    if (meat + seafood > 0) balance += 0.7;
    if (categoriesUsed.size >= 4) request += 1;
  }
  if (c.type === "critic") {
    preference += categoriesUsed.size * 0.35;
    if (totalItems() >= 5) request += 1.5;
    else penalty += 1;
    if (brothUsed) balance += 0.5;
  }
  if (c.type === "easy") {
    balance += 1.5;
  }

  // General variety and bowl quality.
  if (categoriesUsed.size >= 3) balance += 0.8;
  if (categoriesUsed.size >= 5) balance += 0.7;
  if (brothUsed) balance += 0.5;
  if (totalItems() < 4) penalty += 1;

  // Repeating only one ingredient is not a good bowl.
  const largestQuantity = Math.max(0,...items.map(([,qty]) => qty));
  if (largestQuantity >= 5) penalty += 0.8;
  if (largestQuantity >= 7) penalty += 0.7;

  if (isActive("perfectBroth") && brothUsed) preference += 1.5;

  const difference = target > 0 ? Math.abs(target-spent)/target : 1;
  if (spent > target) spendingBonus = 0;
  else if (difference <= 0.01) spendingBonus = 2;
  else if (difference <= 0.05) spendingBonus = 1.8;
  else if (difference <= 0.10) spendingBonus = 1.5;
  else if (difference <= 0.20) spendingBonus = 1;
  else if (difference <= 0.35) spendingBonus = 0.5;

  // Start with a base score, then add customer and bowl performance.
  let score = 4 + preference * 0.35 + balance + request + spendingBonus - penalty;

  if (isActive("secondChance") && penalty > 0) {
    score += Math.min(1.5,penalty);
  }
  if (isActive("happyCustomer")) score += 1;
  if (isActive("scoreBooster")) score += 0.5;
  if (isActive("luckyBowl") && Math.random() < 0.25) score += 1;

  if (isActive("cashback")) {
    const refund = Math.round(spent * 0.2);
    allowance += refund;
    spent = Math.max(0,spent-refund);
  }

  score = Math.max(0,Math.min(10,score));

  return {
    score,
    preference,
    balance,
    request,
    spendingBonus,
    penalty,
    difference
  };
}

/* =========================
   COOKING AND RESULTS
========================= */
function beginCooking(auto = false) {
  if (roundFinished || totalItems() === 0) return;
  roundFinished = true;
  clearInterval(timerInterval);
  clearInterval(cookingInterval);
  showScreen("cookingScreen");
  startCookingSound();
  const pot = document.querySelector(".cooking-pot");
  if (pot) pot.classList.add("is-cooking");

  $("cookingMessage").textContent = auto
    ? `${currentCustomer.name}: "Time's up! I can't wait to try it."`
    : `${currentCustomer.name}: "That smells amazing. I'm excited to try it!"`;

  let progress = 0;
  $("cookProgress").style.width = "0%";
  $("cookPercent").textContent = "0%";

  cookingInterval = setInterval(() => {
    progress += 5;
    $("cookProgress").style.width = `${progress}%`;
    $("cookPercent").textContent = `${progress}%`;
    if (progress >= 100) {
      clearInterval(cookingInterval);
      stopCookingSound();
      if (pot) pot.classList.remove("is-cooking");
      playSound("complete");
      showResults();
    }
  },COOKING_DURATION/20);
}

function finishEmptyBowl() {
  roundFinished = true;
  clearInterval(timerInterval);
  stopCookingSound();
  lastScore = 0;
  pendingOutcome = "fail";
  showScreen("finishScreen");
  $("finishStamp").textContent = "NO BOWL!";
  $("finishTitle").textContent = "Time ran out!";
  $("finishMessage").textContent = "You did not add any ingredients. Try again!";
  setFinishReaction("I was waiting for my malatang, but the bowl is empty. Let's try again!", "disappointed");
  $("finalScore").textContent = "0/10";
  $("scoreBreakdown").innerHTML = "";
  $("perkTitle").textContent = "No reward this time";
  $("perkDescription").textContent = "Build a bowl before the timer reaches zero.";
  $("nextButton").textContent = "Retry Round";
}

function showResults() {
  const result = calculateScore();
  lastScore = result.score;

  if (lastScore < 5) pendingOutcome = "fail";
  else if (lastScore < 8) pendingOutcome = "pass";
  else pendingOutcome = "excellent";

  $("finalScore").textContent = `${lastScore.toFixed(1)}/10`;
  $("scoreBreakdown").innerHTML = `
    <div><span>Customer preference</span><b>${(result.preference*.35).toFixed(1)}</b></div>
    <div><span>Bowl balance</span><b>${result.balance.toFixed(1)}</b></div>
    <div><span>Special request</span><b>${result.request.toFixed(1)}</b></div>
    <div><span>Spending target bonus</span><b>+${result.spendingBonus.toFixed(1)}</b></div>
    <div><span>Penalties</span><b>-${result.penalty.toFixed(1)}</b></div>
  `;

  $("finishStamp").textContent = pendingOutcome === "fail" ? "TRY AGAIN" : "SERVED!";
  $("finishTitle").textContent =
    pendingOutcome === "fail" ? "Not quite there!" :
    pendingOutcome === "pass" ? "Good job, chef!" : "Excellent cooking!";

  $("finishMessage").textContent =
    pendingOutcome === "fail"
      ? "Your customer is not satisfied enough. You need at least 5/10 to move on. Try the same customer and target again."
      : pendingOutcome === "pass"
      ? "Your customer is satisfied. You can move on to the next round."
      : "Your customer loved your bowl! Choose one perk as your reward.";

  $("finishCustomer").textContent = `Prepared for ${currentCustomer.name} · ${money(spent)} coins spent`;

  const finalLines = pendingOutcome === "excellent" ? {
    mood: "excited",
    lines: ["This is fantastic! Every bite is full of flavor. You've made my day!", "Incredible bowl, chef! I would absolutely order this again!", "Wow! You understood exactly what I wanted. Five-star cooking!"]
  } : pendingOutcome === "pass" ? {
    mood: "happy",
    lines: ["That's a tasty bowl. Thank you, chef!", "I enjoyed that! A few little tweaks could make it even better.", "Nice work. I'd be happy to come back!"]
  } : {
    mood: "disappointed",
    lines: ["This wasn't quite what I hoped for. Let's try another combination.", "Hmm... something is missing. I think you can do better!", "I'm not fully satisfied yet. Please give it another try!"]
  };
  setFinishReaction(pickLine(finalLines.lines), finalLines.mood);

  if (pendingOutcome === "excellent") {
    $("perkTitle").textContent = "A special reward awaits!";
    $("perkDescription").textContent = "Choose one of three perks to save in your inventory.";
    $("nextButton").textContent = "Choose My Perk";
  } else if (pendingOutcome === "pass") {
    $("perkTitle").textContent = "Round completed";
    $("perkDescription").textContent = "You passed this round, but you need 8/10 for a perk.";
    $("nextButton").textContent = "Next Round";
  } else {
    $("perkTitle").textContent = "No perk earned";
    $("perkDescription").textContent = "Score at least 5/10 to pass. Reach 8/10 to earn a perk.";
    $("nextButton").textContent = "Retry Round";
  }

  showScreen("finishScreen");
}

/* =========================
   PERK REWARD SELECTION
========================= */
function chooseThreePerks() {
  const shuffled = [...perks].sort(() => Math.random() - 0.5);
  const choices = shuffled.slice(0,3);
  $("perkChoices").innerHTML = "";

  choices.forEach(perk => {
    const card = document.createElement("article");
    card.className = "perk-choice";
    card.innerHTML = `
      <span class="rarity ${perk.rarity}">${perk.rarity}</span>
      <h3>${perk.name}</h3>
      <p>${perk.description}</p>
      <button class="choose-perk">Choose perk</button>
    `;
    card.querySelector("button").addEventListener("click",() => {
      inventory.push(perk);
      playSound("perk");
      renderPerks();
      round++;
      resetRound(false);
    });
    $("perkChoices").appendChild(card);
  });

  showScreen("perkScreen");
}

/* =========================
   BUTTONS
========================= */
$("startButton").addEventListener("click",startGame);
$("howStartButton").addEventListener("click",startGame);
$("howButton").addEventListener("click",() => showScreen("howScreen"));
$("backButton").addEventListener("click",() => showScreen("startScreen"));
$("serveButton").addEventListener("click",() => beginCooking(false));
$("soundToggle").addEventListener("click",toggleSound);
$("cookingSoundToggle").addEventListener("click",toggleSound);
$("homeButton").addEventListener("click",() => {
  clearInterval(timerInterval);
  clearInterval(cookingInterval);
  stopCookingSound();
  showScreen("startScreen");
});

$("nextButton").addEventListener("click",() => {
  if (pendingOutcome === "fail") {
    resetRound(true);
  } else if (pendingOutcome === "excellent") {
    chooseThreePerks();
  } else {
    round++;
    resetRound(false);
  }
});

/* =========================
   INITIAL DISPLAY
========================= */
renderPerks();
updateSoundButtons();
