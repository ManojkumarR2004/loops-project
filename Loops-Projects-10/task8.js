let attempt = 3;
let userPin = 123;
let enterPin;
do {
    enterPin = Number(prompt("Enter Pin "))

    if (userPin === enterPin) {
        console.log("Access granted");
    }
    else {
        console.log("Access Denied")
    }
    attempt--;
} while (userPin !== enterPin && attempt > 0);