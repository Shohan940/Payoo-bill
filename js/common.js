function getValueFromInput(id) {
    const input = document.getElementById(id);
    const value = input.value;
    console.log(value);
    return value;

}

// balance
function getBalance() {
    const balance = document.getElementById("balance");
    const balanceNum = balance.innerText;
    console.log("Current Balance: ", Number(balanceNum));
    return Number(balanceNum);
}

// set balance
function setBalance(value) {
    const balanceElement = document.getElementById("balance");
    balanceElement.innerText = value;
}

// start.................................................
// selected all buttons
const buttons = document.querySelectorAll('.buttons .btn');


// selected all cards
const cards = document.querySelectorAll('#cards-container .cards');


buttons.forEach(button => {
    button.addEventListener('click', () => {
        const targetId = button.getAttribute('buttons-target');

        //hidden all cards
        cards.forEach(card => card.classList.add('hidden'));

        // show the target card
        const targetCard = document.getElementById(targetId);
        if (targetCard) {
            targetCard.classList.remove('hidden');
        }

    });
});
// end...........................................................