const messages = [

    "Спасибо за участие ☀️",

    "Спасибо, отличный выбор 😊",

    "Спасибо, записали ваш голос 📝",

    "Благодарим за дегустацию ☕️",

    "Благодарим за интерес!"

];



let locked = false;



function vote(side) {

    if (locked) return;

    locked = true;

    disableButtons();

    addVote(side);

    showThanks();

}



function disableButtons() {

    document

        .querySelectorAll(".vote-button")

        .forEach(button => {

            button.disabled = true;

        });

}



function enableButtons() {

    document

        .querySelectorAll(".vote-button")

        .forEach(button => {

            button.disabled = false;

        });

}



function randomMessage() {

    return messages[

        Math.floor(

            Math.random() *

            messages.length

        )

    ];

}



function showThanks() {

    const thanks = document.querySelector(".thanks");

    const text = document.querySelector(".thanks-text");



    text.textContent = randomMessage();



    thanks.classList.remove("hidden");



    setTimeout(() => {

        thanks.classList.add("hidden");

        enableButtons();

        locked = false;

    }, 2000);

}