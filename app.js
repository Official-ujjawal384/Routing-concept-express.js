// let inp = document.querySelector(".input");
// function Names(name, delay) {
//     return new Promise((resolve, reject) => {
//         setInterval(() => {
//             inp.value = name;
//             console.log("change text", name);
//             resolve("name");

//         }, delay);
//     });
// }
// async function call() {
//     await Names("Shose...", 1500);
//     await Names("Mobile...", 1500);
//     await Names("Electronic...", 1500);
//    Names("Shoping...", 1500);
// }
// call();

// let inp = document.querySelector(".input");
// let names = ["Shoes...", "Mobile...", "Electronic...", "Laptop...", "Camera..."];

// function delay(ms) {
//     return new Promise(resolve => setTimeout(resolve, ms));
// }

// async function loopNames() {
//     while (true) { // Infinite loop
//         for (let name of names) {
//             inp.value = name;
//             console.log("Showing:", name);
//             await delay(1500); // 1 second delay
//         }
//     }
// }
// inp.addEventListener("click", () => {
//     loopNames();
// });

// let shop = document.querySelector(".shopnow");
// shop.addEventListener("click", function () {
//     console.log("shop now click");
//     return prodects;
// });
//  const signupBtn = document.getElementById("singupBtn");
//     signupBtn.addEventListener("click", () => {
//       // JavaScript से redirect to login page
//       window.location.href = "../profileAccs/singup.html";
//  });

// const express = require("express");
// const app = express();
// const path = require("path");


const express = require("express");
const path = require("path");
const app = express();

const PORT = 5000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use("/prodeucts", express.static(path.join(__dirname, "prodeucts")));

app.get("/", (req, res) => {
    res.render("indeex.ejs");
 
});

app.get("/singup", (req, res) => {
    res.render("singup.ejs");
 
});

app.get("/login", (req, res) => {
    res.render("login.ejs");
 
});
app.get("/profile", (req, res) => {
    res.render("profile.ejs");
 
});
app.get("/resetpass", (req, res) => {
    res.render("resetpass.ejs");
 
});

app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});

