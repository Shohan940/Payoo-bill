// console.log("Login page loaded");
document.getElementById("login-btn").addEventListener("click", function() {
    // input naumber
    const inputNumber = document.getElementById("input-number");
    const contactNumber = inputNumber.value;
    console.log(contactNumber);

    // input password
    const inputPin = document.getElementById("input-pin");
    const pinNumber = inputPin.value;
    console.log(pinNumber);

    // match number and pin
    if (contactNumber == "01234567890" && pinNumber == "1234") {
        // console.log("Login successful");
        alert("Login successful");

        // window.location.assign("home.html");
        window.location.replace("/home.html");

    } 
    else {
        // console.log("Login failed");
        alert("Login failed");
        return;
    }
})