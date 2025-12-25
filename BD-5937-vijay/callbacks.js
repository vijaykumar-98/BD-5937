function sayHello(name) {
  console.log(`Hello, ${name}!`);
}

function greet(name, callback) {
  console.log("Starting greeting...");
  callback(name); // Execute the passed-in function
  console.log("Greeting finished.");
}

// Pass the sayHello function as the callback
greet("Bob", sayHello);


//async 

function fetchData(callback) {
  console.log("Fetching data...");
  // Simulate a 2-second delay for data fetching
  setTimeout(function() {
    const data = { userId: 123, username: "coder" };
    callback(data); // Execute callback with data after delay
  }, 2000);
}

fetchData((data) => {
  console.log("Data received:", data);
});

console.log("Request sent, waiting for data...");



