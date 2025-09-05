'use strict';
/*
const weekdays = ['mon', 'true', 'wed', 'thu', 'fri', 'sat', 'sun'];

const openingHours = {
  [weekdays[3]]: {
    open: 12,
    close: 22,
  },
  [weekdays[4]]: {
    open: 11,
    close: 23,
  },
  [weekdays[5]]: {
    open: 0, // Open 24 hours
    close: 24,
  },
};

const restaurant = {
  name: 'Classico Italiano',
  location: 'Via Angelo Tavanti 23, Firenze, Italy',
  categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
  starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad'],
  mainMenu: ['Pizza', 'Pasta', 'Risotto'],

  // ES6 enhanced object literals
  openingHours,

  order(starterIndex, mainIndex) {
    return [this.starterMenu[starterIndex], this.mainMenu[mainIndex]];
  },

  orderDelivery({ starterIndex = 1, mainIndex = 0, time = '20:00', address }) {
    console.log(
      `Order received! ${this.starterMenu[starterIndex]} and ${this.mainMenu[mainIndex]} will be delivered to ${address} at ${time}`
    );
  },

  orderPasta(ing1, ing2, ing3) {
    console.log(`Here is your paster with ${ing1}, ${ing2} and ${ing3}`);
  },

  orderPizza(mainIngredient, ...otherIngredients) {
    console.log(mainIngredient);
    console.log(otherIngredients);
  },
};
////////////////////////////////////////////
// OTHER WAY TO CREATE A NEW MAP (array of array)
const question = new Map([
  ['question', 'What is the best programing language in the world?'],
  [1, 'C'],
  [2, 'Java'],
  [3, 'JavaScript'],
  ['correct', 3],
  [true, 'Correct'],
  [false, 'Try again'],
]);

////////////////////////////////////////////////////////
///////////////////////////////////////////////////////
////////////////////////////////////////////////////////


console.log(question);

// USING Object.entries() method we get array of array
console.log(Object.entries(openingHours));

// CONVERT OBJECT TO MAP
const hoursMap = new Map(Object.entries(openingHours));
console.log(hoursMap);

// Quiz app
console.log(question.get('question'));
for (const [key, value] of question) {
  if (typeof key === 'number') console.log(`Answer ${key}: ${value}`);
}

// const answer = Number(prompt('What is your answer?'));
const answer = 3;
console.log(answer);
// if (answer === 3) {
//   console.log(question.get(true));
// } else {
//   console.log(question.get(false));
// }
console.log(question.get(question.get('correct') === answer));

// Convert map to array
console.log([...question]);
console.log([...question.entries()]);
console.log([...question.keys()]);
console.log([...question.values()]);

// WHICH DATA STRUCTURE TO USE??
// Arrays or sets: we use them for simple list of values when we do not need to describle them (values).

// Objects or maps: we use them when we need to describe values with keys
// Object: use when need to include functions(methods) / use when working with JSON (can convert to map)
// Maps: use when need to map key to values / use when need keys that are not strings

//////////////////////////////////////////////
---------------MAP-----------------------
// This is the data structure that we can use to map values to keys, the key can be any type, in object the key type is only strings

// to create a map
const rest = new Map();
// to add key and value, we use set()
rest.set('name', 'Classico Italiano');
// using a number as a key
rest.set(1, 'Firenze, Italy');
// this will add content to the map and also return the map
console.log(rest.set(2, 'Lisbon, Portugal'));

rest
  .set('categories', ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'])
  .set('open', 11)
  .set('close', 23)
  .set(true, 'we are open :D')
  .set(false, 'we are closed');

// to read data from the map we use get()method
console.log(rest.get('name'));
console.log(rest.get(true));

const time = 21;
console.log(rest.get(time > rest.get('open') && time < rest.get('close')));

// To check if the map is contain a certaine key, we use has();
console.log(rest.has('categories'));

// To delete element in a map we use delete() method
rest.delete(2);
//  To delete all the element in the map we use clear() method
// rest.clear();
// To count the number of the elements in map we use size property
console.log(rest.size);

// USING ARRAYS OR OBJECTS AS MAPS KEYS
const arr = [1, 2];
rest.set(arr, 'Test');
console.log(rest.get(arr));

// USING AS DOM ELEMENTS
rest.set(document.querySelector('h1'), 'Heading');
console.log(rest);

///////////////////////////////////////
// New Operation to Make Sets Useful
const italianFoods = new Set([
  'pasta',
  'gnocchi',
  'tomatoes',
  'olive oil',
  'garlic',
  'basil',
]);

const mexicanFoods = new Set([
  'tortillas',
  'beans',
  'rice',
  'tomatoes',
  'avocado',
  'garlic',
]);

//////////////////////////////////////////////
////////////////////////////////////////////////
////////////////////////////////////////////////////
//////////////////////////////////////////////////


/*------------intersection() method----------------------*/

// // To intersect to sets and find values that are common between them, we use intersection() method
// const commonFoods = italianFoods.intersection(mexicanFoods);
// console.log('Intersection:', commonFoods);
// // To return the an array from both sets, we use (...)spread operator
// console.log([...commonFoods]);

// /*------------union() method----------------------*/
// // This will give all the elements from both sets without dublicates
// const italiaMexicanFusion = italianFoods.union(mexicanFoods);
// console.log('Union:', italiaMexicanFusion);

// // To return the an array from both sets without dublicates
// console.log([...new Set([...italianFoods, ...mexicanFoods])]);
// console.log([...italiaMexicanFusion]);

// /*------------difference() method----------------------*/
// // This will give us a new set that only containing all the elements from the first set that are not present to the second set
// const uniqueItalianFoods = italianFoods.difference(mexicanFoods);
// console.log('Difference italian:', uniqueItalianFoods);

// const uniqueMexicanFoods = mexicanFoods.difference(italianFoods);
// console.log('Difference italian:', uniqueMexicanFoods);

// console.log(new Set([...uniqueItalianFoods, ...uniqueMexicanFoods]));

// /*------------symmetricDifference() method----------------------*/
// // This will give us all the element that are present in either sets but not in both
// const uniqueItalianAndMexicanFoods =
//   italianFoods.symmetricDifference(mexicanFoods);
// console.log(uniqueItalianAndMexicanFoods);

// /*------------isDisjointFrom() method----------------------*/
// // We can use this to check either one set is completly different from another set and it will return true or false
// console.log(italianFoods.isDisjointFrom(mexicanFoods));

// ///////////////////////////////////////
// // SET: is the collection of unique values can never have dublicates / it has no indexes and there is no way to have values out of the set like [0] / the main objective is to remove the dublicate values in a set / collection

// const ordersSet = new Set([
//   'Pasta',
//   'Pizza',
//   'Pizza',
//   'Risotto',
//   'Pasta',
//   'Pizza',
// ]);
// // this will return the collection of values without dublicates and it values are iritable
// console.log(ordersSet);
// // it can take a string too and it will be iritable
// console.log(new Set('Jonas'));
// // this will return the size of the set/ collection
// console.log(ordersSet.size);
// // to check if an element is in the set / collection that will return true or false
// console.log(ordersSet.has('Pizza'));
// console.log(ordersSet.has('Bread'));
// // adding new element to a set
// ordersSet.add('Garlic Bread');
// console.log(ordersSet);

// // delete an element in the set / collection
// ordersSet.delete('Risotto');
// console.log(ordersSet);

// // to delete all of the element in the set / collection
// // ordersSet.clear();
// console.log(ordersSet);

// // Looping over the element of the set
// for (const order of ordersSet) console.log(order);

// // Example to remove values that are dublicate in the set
// const staff = ['Waiter', 'Chef', 'Waiter', 'Manager', 'Chef', 'Waiter'];
// // using spread operator will return new collection of an arrays
// const staffUnique = [...new Set(staff)];
// console.log(staffUnique);

// // To return the size of array or the collection
// console.log(
//   new Set(['Waiter', 'Chef', 'Waiter', 'Manager', 'Chef', 'Waiter']).size
// );

// // To return numbers of the letters of the string
// console.log(new Set('Ismail').size);
// PROPERTY NAMES
// returning the array of the names of the propreties of an object
// const properties = Object.keys(openingHours);
// console.log(properties);

// // showing the length of the properties
// // console.log(`We are open on ${properties.length} days`);
// let openStr = `We are open on ${properties.length} days:`;

// // Looping over the names of propertie or keys on an Object
// for (const day of properties) {
//   // console.log(day);
//   openStr += ` ${day},`;
// }
// console.log(openStr);

// // PROPERTY VALUES
// // bellow will return the values of the objects names
// const values = Object.values(openingHours);
// console.log(values);

// Returning the array with their `({[properties name and values]})` using entries() method
// const entries = Object.entries(openingHours);
// console.log(entries);

// // LOOPING OVER THE WHOLE OBJECT
// for (const x of entries) {
//   console.log(x);
// }
// // example
// for (const [day, { open, close }] of entries) {
//   console.log(`On ${day} we open at ${open} and close at ${close}`);
// }
/*
///////////////////////////////////////////////////////
// Optional chaining

if (restaurant.openingHours && restaurant.openingHours.mon)
  console.log(restaurant.openingHours.mon.open);

// With optional chaining to find if the property of an object is present
console.log(restaurant.openingHours.mon?.open);
console.log(restaurant.openingHours?.mon?.open);

// Example (check if open property exist in the days array)
const days = ['mon', 'true', 'wed', 'thu', 'fri', 'sat', 'sun'];

for (const day of days) {
  const open = restaurant.openingHours[day]?.open ?? 'closed';
  console.log(`On ${day}, we open at ${open}`);
}

// Example 2 to check if a method exist
console.log(restaurant.order?.(0, 1) ?? 'Method does not exist');
console.log(restaurant.orderRisotto?.(0, 1) ?? 'Method does not exist');

// To check if an Array is empty
// const users = [{ name: 'Jonas', email: 'hello@jonas.io' }];
const users = [];
console.log(users[0]?.name ?? 'User array empty');

/////////////////////////////////////
// the for of loop
const menu = [...restaurant.starterMenu, ...restaurant.mainMenu];
console.log(menu);

for (const items of menu) console.log(items);

for (const [i, el] of menu.entries()) {
  console.log(`${i + 1}: ${el}`);
}

// const rest1 = {
//   name: 'Capri',
//   // numGuests: 20,
//   numGuests: 0,
// };

// const rest2 = {
//   name: 'La Piazza',
//   owner: 'Giovanni Rossi',
// };

// OR assignment operator
// rest1.numGuests = rest1.numGuests || 10;
// rest2.numGuests = rest2.numGuests ||  10;

// rest1.numGuests ||= 10;
// rest2.numGuests ||= 10;

// nullish assignment operator
// rest1.numGuests ??= 10;
// rest2.numGuests ??= 10;

// AND assignment operator
// rest1.owner = rest1.owner && '<ANONYMOUOS>';
// rest2.owner = rest2.owner && '<ANONYMOUOS>';

// rest1.owner &&= '<ANONYMOUOS>';
// rest2.owner &&= '<ANONYMOUOS>';

// console.log(rest1);
// console.log(rest2);

/*
restaurant.numGests = 0;
const guests = restaurant.numGests || 10;
console.log(guests);

// Nullish: null and undefined (NOT 0 or '')
const guestCorrect = restaurant.numGests ?? 10;
console.log(guestCorrect);

//DESTRUCTURING
// SPREAD, because on right side of =
const arr = [1, 2, ...[3, 4]];

// REST, because on the Left side of =
const [a, b, ...others] = [1, 2, 3, 4, 5];
console.log(a, b, others);

// Objects
const { sat, ...weekdays } = restaurant.openingHours;
console.log(weekdays);

// FUNCTIONS
const add = function (...numbers) {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) sum += numbers[i];
  console.log(sum);
};
add(2, 3);

const x = [23, 5, 7];
add(...x);

restaurant.orderPizza('mushrooms', 'onions', 'olives', 'spinach');

console.log('---- OR ----');

// use any data type, return any data type, short-circuiting
console.log(3 || 'jonas');
console.log('' || 'jonas');
console.log(true || 0);
console.log(undefined || null);

console.log(undefined || 0 || '' || 'hello' || 23 || null);

restaurant.numGests = 23;
const guests1 = restaurant.numGests ? restaurant.numGests : 10;
console.log(guests1);

const guests2 = restaurant.numGests || 10;
console.log(guests2);

console.log('---- ADD ----');
console.log(0 && 'Jonas');
console.log(7 && 'Jonas');

console.log('Hello' && 23 && null && 'jonas');

// practical example
if (restaurant.orderPizza) {
  restaurant.orderPizza('mushrooms', 'spinach');
}

restaurant.orderPizza && restaurant.orderPizza('mushrooms', 'spinachs');

/*
////////////////////////////////////
// The Spread Operator (...)

const arr = [7, 8, 9];
const badNewArr = [1, 2, arr[0], arr[1], arr[2]];
console.log(badNewArr);

const newArr = [1, 2, ...arr];
console.log(newArr);
console.log(...newArr);

const newMenu = [...restaurant.mainMenu, 'Gnocci'];
console.log(newMenu);

// Copy array
const mainMenuCopy = [...restaurant.mainMenu];

//Join 2 arrays
const menu = [...restaurant.mainMenu, ...restaurant.starterMenu];
console.log(menu);

// Iterables: arrays, strings, maps, sets, Not objects
const str = 'Jonas';
const letters = [...str, '', 'i'];
console.log(letters);
console.log(...str);

const ingredients = [
  // prompt("Let's make pasta! Ingredient 1?"),
  // prompt("Let's make pasta! Ingredient 2?"),
  // prompt("Let's make pasta! Ingredient 3?"),
];

console.log(ingredients);
restaurant.orderPasta(...ingredients);

// Objects
const newRestaurant = { foundedIn: 1989, ...restaurant, founder: 'Ismail' };
console.log(newRestaurant);

const restaurantCopy = { ...restaurant };
restaurantCopy.name = 'Ristorante Roma';
console.log(restaurantCopy.name);
console.log(restaurant.name);

/*
///////////////////////////////////////////
//Destructuring Objects
restaurant.orderDelivery({
  time: '22:30',
  address: 'Via del sole, 21',
  mainIndex: 2,
  starterIndex: 2,
});

restaurant.orderDelivery({
  address: 'Via del sole, 21',
  starterIndex: 1,
});

const { name, openingHours, categories } = restaurant;
console.log(name, openingHours, categories);

const {
  name: restaurantName,
  openingHours: hours,
  categories: tags,
} = restaurant;
console.log(restaurantName, hours, tags);

//Default values
const { menu = [], starterMenu: starters = [] } = restaurant;
console.log(menu, starters);

//Mutating variables
let a = 111;
let b = 999;
const obj = { a: 23, b: 7, c: 14 };
({ a, b } = obj);
console.log(a, b);

// Nested objects
const {
  fri: { open: o, close: c },
} = openingHours;
console.log(o, c);



// Destructuring array
const arr = [2, 3, 4];
const a = arr[0];
const b = arr[1];
const c = arr[2];

const [x, y, z] = arr;
console.log(x, y, z);
console.log(arr);

let [main, , secondary] = restaurant.categories;
console.log(main, secondary);

// Switching variables
// const temp = main;
// main = secondary;
// secondary = temp;
// console.log(main, secondary);

[main, secondary] = [secondary, main];
console.log(main, secondary);

// Receive 2 return values from a function
const [starter, mainCourse] = restaurant.order(2, 0);
console.log(starter, mainCourse);

const nested = [2, 4, [5, 6]];
// const [i, , j] = nested;
const [i, , [j, k]] = nested;
console.log(i, j, k);

// Default values
const [p = 1, q = 1, r = 1] = [8, 9];
console.log(p, q, r);

// CHALLENGE FOOTBALL BET APP

const game = {
  team1: 'Bayern Munich',
  team2: 'Borrussia Dortmund',
  players: [
    [
      'Neuer',
      'Pavard',
      'Martinez',
      'Alaba',
      'Davies',
      'Kimmich',
      'Goretzka',
      'Coman',
      'Muller',
      'Lewandowski',
    ],
    [
      'Burki',
      'Schulz',
      'Hummels',
      'Akanji',
      'Hakimi',
      'Weigl',
      'Witsel',
      'Hazard',
      'Brandt',
      'Sancho',
      'Gotze',
    ],
  ],
  score: '4:0',
  scored: ['Lewandowski', 'Gnarby', 'Lewansowski', 'Hummels'],
  date: 'Nov 9th, 2037',
  odds: {
    team1: 1.33,
    x: 3.25,
    team2: 6.5,
  },
};

const goalScore = Object.entries()

const entries = Object.entries(openingHours);
console.log(entries);

// LOOPING OVER THE WHOLE OBJECT
for (const x of entries) {
  console.log(x);
}
// example
for (const [day, { open, close }] of entries) {
  console.log(`On ${day} we open at ${open} and close at ${close}`);
}

// 1.
const [players1, players2] = game.players;
console.log(players1, players2);

// 2.
const [gk, ...fieldPlayers] = players1;
console.log(gk, fieldPlayers);

// 3.
const allPlayers = [...players1, ...players2];
console.log(allPlayers);

// 4.
const players1Final = [...players1, 'Thiago', 'Coutinho', 'Periscic'];
console.log(players1Final);

// 5.
const {
  odds: { team1, x: draw, team2 },
} = game;
console.log(team1, draw, team2);

// 6.
const printGoals = function (...players) {
  console.log(players);
  console.log(`${players.length} goals were scored`);
  console.log(...players);
};

printGoals('Davies', 'Muller', 'Lewandowski', 'Kimmich');
printGoals('Davies', 'Muller');
printGoals(...game.scored);

// 7.
team1 < team2 && console.log('Team 1 is more likely to win');
team1 > team2 && console.log('Team 2 is more likely to win');



const game = {
  team1: 'Bayern Munich',
  team2: 'Borrussia Dortmund',
  players: [
    [
      'Neuer',
      'Pavard',
      'Martinez',
      'Alaba',
      'Davies',
      'Kimmich',
      'Goretzka',
      'Coman',
      'Muller',
      'Lewandowski',
    ],
    [
      'Burki',
      'Schulz',
      'Hummels',
      'Akanji',
      'Hakimi',
      'Weigl',
      'Witsel',
      'Hazard',
      'Brandt',
      'Sancho',
      'Gotze',
    ],
  ],
  score: '4:0',
  scored: ['Lewandowski', 'Gnarby', 'Lewansowski', 'Hummels'],
  date: 'Nov 9th, 2037',
  odds: {
    team1: 1.33,
    x: 3.25,
    team2: 6.5,
  },
  scorers: {
    Gnarby: 1,
    Hummels: 1,
    Lewandowski: 2,
  },
};
// coding challenge #2
// 1. loop over the game.scored array and print each player name to the console along with the goal number.
// this willl return the index numbers and the names of the arrays
for (const [i, player] of game.scored.entries())
  console.log(`Goal ${i + 1}: ${player}`);

// 2. To calculate the average odd of the object
// this will return an array of object values
const odds = Object.values(game.odds);
let average = 0;
for (const odd of odds) average += odd;
average /= odds.length;

console.log(average);

// 3. To
// his will return an array of arrays in each position will have  names and their values (Object.entries(game.odds))
for (const [team, odd] of Object.entries(game.odds)) {
  const teamStr = team === 'x' ? 'draw' : `victory ${game[team]}`;
  console.log(`Odd of ${teamStr} ${odd}`);
}

/*

//My solution

// 1. loop over the game.scored array and print each player name to the console along with the goal number.
const goalScore = Object.entries(game.scored);
console.log(goalScore);

for (const [i, values] of goalScore) {
  console.log(`Goal ${Number(i) + 1}: ${values}`);
}

let average = 0;
const numLeng = Object.values(game.odds);
console.log(numLeng);
for (const oddes of numLeng) {
  average += oddes / 3;
}
console.log(`The average is: ${average}`);

console.log(`Odd of victory ${game.team1}: ${numLeng[0]}`);
console.log(`Odd of draw: ${numLeng[1]}`);
console.log(`Odd of victory ${game.team2}: ${numLeng[2]}`);



// CHALLENGE
const gameEvents = new Map([
  [17, 'GOAL'],
  [36, 'Substitution'],
  [47, 'GOAL'],
  [61, 'Substitution'],
  [64, 'Yellow Card'],
  [69, 'Red Card'],
  [70, 'Substitution'],
  [72, 'Substitution'],
  [76, 'GOAL'],
  [80, 'GOAL'],
  [92, 'Yellow Card'],
]);

// 1. To return a new set of values without any dublicates
const events = new Set(gameEvents.values());
console.log(events);
// To return an array of the set of values we use [...new Set(gameEvents.values())];
const eventsdublicates = [...new Set(gameEvents.values())];
console.log(eventsdublicates);

// 2. To delete an object in a set
gameEvents.delete(64);

// 3. To calculate the avarage of the events happened in the game
console.log(
  `An event happened, on average, every ${90 / gameEvents.size} minutes`
);

// to return arrays of keys
// const time = [...gameEvents.keys()];
// console.log(time);

// to return the last key
const time = [...gameEvents.keys()].pop();

console.log(
  `An event happened, on average, every ${time / gameEvents.size} minutes`
);

// const staffUnique = [...new Set(staff)];
// console.log(staffUnique);

console.log(gameEvents);

// const events = gameEvents.get(gameEvents);
// console.log(events);

// for (const [keys, values] of gameEvents) {
//   if (keys >= 0 && keys <= 45) {
//     console.log(`[FIRST HALF] ${keys}: ${values}`);
//   } else {
//     console.log(`[SECOND HALF] ${keys}: ${values}`);
//   }
// }

// 4.
for (const [min, event] of gameEvents) {
  const half = min <= 45 ? 'FIRST' : 'SECOND';
  console.log(`${half} HALF ${min}: ${event}`);
}

///////////////////////////////////////////////////////

// WORKIG WITH STRINGS
const airline = 'TAP Air Portugal';
const plane = 'A320';

// displaying the position of a character in a string
console.log(plane[0]);
console.log(plane[1]);
console.log(plane[2]);
console.log('B737'[0]);

// Reading the length of string
console.log(airline.length);
console.log('B737'.length);

// METHOD WITH STRINGS
// reading the position of a first character in a string
console.log(airline.indexOf('r'));
// reading the position of a last character in a string
console.log(airline.lastIndexOf('r'));
// reading the position of entere word
console.log(airline.indexOf('Portugal'));
// to return(extract) a new sub string form the string using slice()method
// from the start
console.log(airline.slice(4));
// from the start to end
console.log(airline.slice(4, 7));

// extracting a sub-string from start to indexof
console.log(airline.slice(0, airline.indexOf(' ')));
console.log(airline.slice(airline.lastIndexOf(' ') + 1));

// reading the position of character from the last
console.log(airline.slice(-2));
console.log(airline.slice(1, -1));

// Example of a function that receive a set and check if the set is middle seat
const checkMiddleSeat = function (seat) {
  // B and E are middle seats
  const s = seat.slice(-1);
  if (s === 'B' || s === 'E') console.log('You got the middle seat ');
  else console.log('You got lucky seat');
};

checkMiddleSeat('11B');
checkMiddleSeat('23C');
checkMiddleSeat('3E');

// javaScript behind the scene, convert string to object when calling a function with a string
console.log(new String('jonas'));


const airline = 'TAP Air Portugal';
const plane = 'A320';

// To change the case of the string
console.log(airline.toLowerCase());
console.log(airline.toUpperCase());

// To fix capitalization in name
const passenger = 'jOnAS';
const passengerLower = passenger.toLowerCase();
const passengerCorrect =
  passengerLower[0].toUpperCase() + passengerLower.slice(1);
console.log(passengerCorrect);

// Comparing emails
const email = 'hello@jonas.io';
const loginEmail = 'Hello@Jonas.Io \n';

const lowerEmail = loginEmail.toLowerCase();
// to remove the empty spaces
const trimmedEmail = loginEmail.trim();

const normalizedEmail = loginEmail.toLowerCase().trim();
console.log(normalizedEmail);
console.log(email === normalizedEmail);

// Replacing a character in a string
const priceGB = '288,97@';
const priceUS = priceGB.replace('@', '$').replace(',', '.');
console.log(priceUS);

// Replacing a whole word in a string
const announcement =
  'all passengers come to boarding door 23. Boarding door 23!';

console.log(announcement.replace('door', 'gate'));
// console.log(announcement.replaceAll('door', 'gate'));

// Other way to replace words that are in common in one string
console.log(announcement.replace(/door/g, 'gate'));

// METHOD THAT RETURN BOOLEAN
const plan = 'Airbus A320neo';
console.log(plan.includes('A320'));
console.log(plane.includes('Boeing'));
console.log(plan.startsWith('Airb'));

if (plan.startsWith('Airbus') && plan.endsWith('neo')) {
  console.log('Part of the NEW Airbus family');
}

// Function to check passangers items
const checkBaggage = function (items) {
  const baggage = items.toLowerCase();

  if (baggage.includes('knife') || baggage.includes('gun')) {
    console.log('You are Not allowed on board');
  } else {
    console.log('Welcome aboard');
  }
};

checkBaggage('I have a laptop, and a pocket knife');
checkBaggage('Socks and camera');

*/

////////////////////////////////////////////////////
// split() method: allows us to split a string into multiple part based on a divider string and return everything in a array

// join() method: allows us to join multiple part of string  based on a divider string and return a string

console.log('a+very+nice+string'.split('+'));
console.log('Jonas Schmedtman'.split(' '));

const [firstName, lastName] = 'Jonas Schmedtman'.split(' ');

const newName = ['Mr.', firstName, lastName.toUpperCase()].join(' ');

console.log(newName);

// A function to capitalize the first character in each word receive from the string
const capitalizeName = function (name) {
  const names = name.split(' ');
  const namesUpper = [];

  for (const n of names) {
    // namesUpper.push(n[0].toUpperCase() + n.slice(1));
    namesUpper.push(n.replace(n[0], n[0].toUpperCase()));
  }
  console.log(namesUpper.join(' '));
};

capitalizeName('jassica ann smith davis');

///////////////////////////////////////////////
// PADDING A STRING: to add a number of character to a string untill the string has a disere length

const message = 'Go to gate 23!';
console.log(message.padStart(20, '+').padEnd(30, '+'));

// A function that mask a certain length of a string and return it
const maskCreditCard = function (number) {
  const str = number + '';
  const last = str.slice(-4);
  return last.padStart(str.length, '*');
};

console.log(maskCreditCard(123456712345));

// Repeat Method
const message2 = 'Bad weather.... All Departues Delayed...';
console.log(message2.repeat(5));

const planesInLine = function (n) {
  console.log(`There are ${n} planes in line ${'-> '.repeat(n)}`);
};

planesInLine(5);
