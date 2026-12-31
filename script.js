let set = [
  // Domestic Animals
  ["🐕", "dog"],
  ["🐈", "cat"],
  ["🐂", "ox"],
  ["🐖", "pig"],
  ["🐎", "horse"],
  ["🐑", "sheep"],
  ["🐐", "goat"],
  ["🐓", "rooster"],
  ["🦃", "turkey"],
  ["🦆", "duck"],
  ["🐇", "rabbit"],
  ["🐁", "mouse"],
  ["🐀", "rat"],
  ["🐹", "hamster"],
  ["🐿️", "chipmunk"],
  ["🦔", "hedgehog"],
  ["🐄", "cow"],
  ["🐕‍🦺", "service dog"],
  ["🐈‍⬛", "black cat"],

  // Wild Mammals
  ["🦁", "lion"],
  ["🐯", "tiger face"],
  ["🐅", "tiger"],
  ["🐆", "leopard"],
  ["🐘", "elephant"],
  ["🦏", "rhinoceros"],
  ["🦛", "hippopotamus"],
  ["🦒", "giraffe"],
  ["🦓", "zebra"],
  ["🦍", "gorilla"],
  ["🦧", "orangutan"],
  ["🐒", "monkey"],
  ["🐵", "monkey face"],
  ["🙈", "see-no-evil monkey"],
  ["🐻", "bear"],
  ["🐻‍❄️", "polar bear"],
  ["🐼", "panda"],
  ["🦊", "fox"],
  ["🐺", "wolf"],
  ["🦝", "raccoon"],
  ["🦡", "badger"],
  ["🦨", "skunk"],
  ["🦦", "otter"],
  ["🦥", "sloth"],
  ["🦫", "beaver"],
  ["🦣", "mammoth"],
  ["🦌", "deer"],
  ["🫎", "moose"],
  ["🐪", "camel"],
  ["🐫", "two-hump camel"],
  ["🦙", "llama"],
  ["🦘", "kangaroo"],
  ["🦬", "bison"],
  ["🐃", "water buffalo"],
  ["🐗", "wild boar"],

  // Birds
  ["🦅", "eagle"],
  ["🦉", "owl"],
  ["🦇", "bat"],
  ["🦜", "parrot"],
  ["🦚", "peacock"],
  ["🦢", "swan"],
  ["🦩", "flamingo"],
  ["🐦", "bird"],
  ["🐧", "penguin"],
  ["🐤", "baby chick"],
  ["🐣", "hatching chick"],
  ["🐥", "front-facing baby chick"],
  ["🕊️", "dove"],
  ["🦆", "duck"],
  ["🪿", "goose"],
  ["🐦‍⬛", "black bird"],
  ["🐦‍🔥", "phoenix"],
  ["🦤", "dodo"],
  ["🪶", "feather"],
  ["🐓", "rooster"],

  // Reptiles and Amphibians
  ["🐍", "snake"],
  ["🐢", "turtle"],
  ["🦎", "lizard"],
  ["🐊", "crocodile"],
  ["🐸", "frog"],
  ["🦖", "T-Rex"],
  ["🦕", "sauropod"],

  // Sea Creatures
  ["🐬", "dolphin"],
  ["🐳", "spouting whale"],
  ["🐋", "whale"],
  ["🦈", "shark"],
  ["🐟", "fish"],
  ["🐠", "tropical fish"],
  ["🐡", "blowfish"],
  ["🦭", "seal"],
  ["🦦", "otter"],
  ["🦀", "crab"],
  ["🦞", "lobster"],
  ["🦐", "shrimp"],
  ["🦑", "squid"],
  ["🐙", "octopus"],
  ["🪼", "jellyfish"],
  ["🪸", "coral"],
  ["🐚", "shell"],
  ["🦪", "oyster"],
  ["🐢", "turtle"],

  // Insects and Small Creatures
  ["🐝", "honeybee"],
  ["🐛", "caterpillar"],
  ["🦋", "butterfly"],
  ["🐌", "snail"],
  ["🐞", "ladybug"],
  ["🐜", "ant"],
  ["🪲", "beetle"],
  ["🪳", "cockroach"],
  ["🕷️", "spider"],
  ["🦂", "scorpion"],
  ["🦟", "mosquito"],
  ["🪰", "fly"],
  ["🪱", "worm"],
  ["🦗", "cricket"],
  ["🦠", "microbe"],
  ["🪳", "cockroach"],
  ["🪰", "fly"],
  ["🪱", "worm"],

  // Mythical and Fantasy Creatures
  ["🦄", "unicorn"],
  ["🐉", "dragon"],
  ["🐲", "dragon face"],
  ["👾", "alien monster"],
  ["👻", "ghost"],
  ["🧚", "fairy"],
  ["🧜", "merperson"],
  ["🧞", "genie"],
  ["🧌", "troll"],

  // Additional Animals
  ["🦨", "skunk"],
  ["🦔", "hedgehog"],
  ["🦝", "raccoon"],
  ["🦡", "badger"],
  ["🦫", "beaver"],
  ["🦥", "sloth"],
  ["🦦", "otter"],
  ["🦙", "llama"],
  ["🦘", "kangaroo"],
  ["🦣", "mammoth"],
  ["🦬", "bison"],
  ["🫏", "donkey"],
  ["🫎", "moose"],
  ["🦤", "dodo"],
];



// Take username from user
let username = window.prompt("Enter your name:");

if (username === null || username.trim() === "") {
  username = "Guest";
}

// Display welcome message
document.getElementById("welcome").textContent = `Welcome, ${username}! 👋`;

// Find random animal
function findAnimal() {
  let val = Math.floor(Math.random() * set.length);

  let result = document.getElementById("result");

  result.style.animation = "none";
  result.offsetHeight;
  result.style.animation = "appear 0.4s ease";

  result.innerHTML = `<span class="emoji">${set[val][0]}</span><span class="name">${set[val][1]}</span>`;
}

// Reset animal

function resetAnimal() {
  // Clear previous animal
  document.getElementById("result").innerHTML = "";

  // Ask for username again
  let newName = window.prompt("Enter your name:");

  if (newName === null || newName.trim() === "") {
    username = "Guest";
  } else {
    username = newName.trim();
  }

  // Update welcome message
  document.getElementById("welcome").textContent = `Welcome, ${username}! 👋`;
}