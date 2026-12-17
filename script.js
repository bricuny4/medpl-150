
// Get the current Friendpoints from the page address.

function getPoints() {
    var address = new URLSearchParams(window.location.search);

    return Number(address.get("points")) || 0;
}


// Add points when a player makes a choice.

function choose(points, link) {

    var total = getPoints() + points;

    link.href = link.href.split("?")[0] + "?points=" + total;

    return true;
}


// Display the final score.

function showResult() {

    var score = getPoints();

    document.getElementById("score").innerHTML =
        "You earned " + score + " out of 20 Friendpoints.";

    if (score < 10) {

        document.getElementById("message").innerHTML =
            "Ending 4: Not a good friend";

        document.getElementById("explanation").innerHTML =
            "You earned fewer than 10 points. Your friend is disappointed and blocks you on Instagram.";

    } else if (score < 15) {

        document.getElementById("message").innerHTML =
            "Ending 5: A decent friend";

        document.getElementById("explanation").innerHTML =
            "You earned at least 10 points. You're a decent friend!";

    } else if (score < 20) {

        document.getElementById("message").innerHTML =
            "Ending 6: A great friend";

        document.getElementById("explanation").innerHTML =
            "You earned at least 15 points. You're a great friend!";

    } else {

        document.getElementById("message").innerHTML =
            "Ending 7: The bestest friend!";

        document.getElementById("explanation").innerHTML =
            "You earned all 20 points. You're the bestest friend!";
    }
}

