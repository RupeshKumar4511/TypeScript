"use strict";
// Handle promise in TypeScript
function fetchUser(id) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ id: 1, name: "John Doe" });
        }, 1000);
    });
}
// Async/Await
async function getUserData(id) {
    try {
        const user = await fetchUser(id);
        console.log(user.name);
    }
    catch (error) {
        console.log(error);
    }
}
// Generic async function 
async function fetchData(url) {
    const response = await fetch(url);
    return response.json();
}
fetchData("http://localhost:3000/users"); // here string represents string passed as argument.
//# sourceMappingURL=promise.js.map