document.getElementById("withdraw-btn").addEventListener("click", function(){
    // get agent number
    const agentNumber = getValueFromInput("agent-number");
    if(agentNumber.length !=11) {
        alert("Invalid agent number. Please enter a valid 11-digit number.");
        return;
    }
    // get amount
    const amountNum = getValueFromInput("input-amount");
    // get current balance
    const currentBalance = getBalance();
    // calculate new balance
    const newBalance = currentBalance - Number(amountNum);
    if(newBalance < 0) {
        alert("Insufficient balance. Please enter a valid amount.");
        return;
    }
    const cashPin = getValueFromInput("input-pin");
    if(cashPin == "1234") {
        alert("cashout successful");
        console.log("new balance: " + newBalance);
        setBalance(newBalance);
    }
    else{
        alert("Invalid PIN. Please try again.");
        return;
    }
})

