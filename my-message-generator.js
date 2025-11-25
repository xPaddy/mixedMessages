const messagesObj = {
   yourPlanet: ["earth", "sun", "moon", "jupiter", "sun"],
   yourEmotionalAnimal: ["trash panda", "cat", "frog", "koala bear", "sloth"],
   yourFortune: ["stress", "horror", "luck", "adventure", "new things/people"]
};

let fortuneTeller = [];

for (let prop in messagesObj) {
   // create a random index number
   let randomIndex = Math.floor(Math.random() * messagesObj[prop].length);
   // push 
   switch (prop) {
      case "yourPlanet":
         fortuneTeller.push(`You are a child of the ${messagesObj[prop][randomIndex]}.`);
         break;
      case "yourEmotionalAnimal":
         fortuneTeller.push(`Your emotional animal is a ${messagesObj[prop][randomIndex]}.`);
         break;
      case "yourFortune":
         fortuneTeller.push(`Your day will be full of ${messagesObj[prop][randomIndex]}.`);
   }
}

function formatOutput(arr) {
   console.log(arr.join("\n"));
}

formatOutput(fortuneTeller);