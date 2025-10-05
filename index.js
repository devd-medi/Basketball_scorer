let home = document.getElementById("home-score-num");
let guest = document.getElementById("guest-score-num");
let homeScore = 0;
let guestScore = 0;

function addOneHome() {
    homeScore++;
    home.textContent = homeScore;
}

function addOneGuest() {
    guestScore ++;
    guest.textContent = guestScore;
}

function addTwoHome() {
    homeScore +=2;
    home.textContent = homeScore;
}

function addTwoGuest() {
    guestScore +=2;
    guest.textContent = guestScore;
}

function addThreeHome() {
    homeScore +=3;
    home.textContent = homeScore;
}

function addThreeGuest() {
    guestScore +=3;
    guest.textContent = guestScore;
}