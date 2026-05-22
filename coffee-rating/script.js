// Default Coffee Data
let coffees = JSON.parse(localStorage.getItem("coffees")) || [

  {
    id:1,
    name:"Espresso",
    votes:0
  },

  {
    id:2,
    name:"Cappuccino",
    votes:0
  },

  {
    id:3,
    name:"Latte",
    votes:0
  },

  {
    id:4,
    name:"Mocha",
    votes:0
  }

];

// Container
const coffeeContainer = document.getElementById("coffeeContainer");

// Display Coffees
function displayCoffees(){

  coffeeContainer.innerHTML = "";

  coffees.forEach(coffee => {

    const card = document.createElement("div");

    card.classList.add("card");

    card.innerHTML = `
      <h2>${coffee.name}</h2>

      <div class="votes">
        Votes: ${coffee.votes}
      </div>

      <button onclick="voteCoffee(${coffee.id})">
        👍 Vote
      </button>
    `;

    coffeeContainer.appendChild(card);

  });

}

// Vote Function
function voteCoffee(id){

  coffees = coffees.map(coffee => {

    if(coffee.id === id){
      coffee.votes += 1;
    }

    return coffee;

  });

  // Save to Local Storage
  localStorage.setItem("coffees", JSON.stringify(coffees));

  // Refresh UI
  displayCoffees();

}

// Initial Display
displayCoffees();