let buttonColours = ["red", "blue", "green", "yellow" ,"purple","orange" , "black","pink"];
let flashSpeed = 500;   // initial button flash speed
let sequenceDelay = 700; // initial delay between sequence items

let gamePattern = [];
let userClickedPattern = [];
let level = 0;
let lives = 3;

let started = false;
let gameOver = false;

let currScore = 0;
let leaderScore = 0;

 
// Key press to start or continue
 
$(document).keypress(function() {
    if (!started) {
        // Game start
        level = 0;
        lives = 3;
        gamePattern = [];
        started = true;
        gameOver = false;
        $("#level-title").text("Level " + level);
        $("#progress-bar").css("width", "0%");
        nextSequence();
    } else if (gameOver) {
        // Replay same level if lives left
        if (lives > 0) {
            showSequence();
            gameOver = false;
            $("#level-title").text("Lives left: " + lives + " | Repeat the sequence");
        } else {
            // Full restart
            resetGame();
            $("#level-title").text("Level " + level);
            nextSequence();
        }
    }
});

 
// Button click handling
 
$(".btn").click(function() {
    let userChosenColour = $(this).attr("id");
    userClickedPattern.push(userChosenColour);

    playSound(userChosenColour);
    animatePress(userChosenColour);

    checkAnswer(userClickedPattern.length - 1);
});

 
// Check user input
 
function checkAnswer(currentLevel) {
    if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
        // Update progress bar
        let percent = ((currentLevel + 1) / gamePattern.length) * 100;
        $("#progress-bar").css("width", percent + "%");

        // Completed sequence
        if (userClickedPattern.length === gamePattern.length) {
            setTimeout(nextSequence, 1000);
        }
    } else {
        // Wrong click
        lives--;
        playSound("wrong");
        $("body").addClass("game-over");
        setTimeout(() => $("body").removeClass("game-over"), 200);

        if (lives > 0) {
            gameOver = true;
            $("#level-title").text("Lives left: " + lives + " | Press any key to continue this level");
        } else {
            gameOver = true;
            $("#level-title").text("Game Over! Press any key to Restart");

            // Update high score
            if (level - 1 > leaderScore) {
                leaderScore = level - 1;
                $("#high-score").text("New High Score: " + leaderScore);

                // Confetti
                confetti({ particleCount: 300, spread: 80, origin: { y: 0.6 } });
            } else {
                $("#high-score").text("Your Score: " + (level - 1));
            }

            resetGame();
        }
    }
}

 
// Next sequence
 
function nextSequence() {
    userClickedPattern = [];
    level++;
    $("#level-title").text("Level " + level);

    // Speed up flash & sequence gradually
    flashSpeed = Math.max(150, flashSpeed - 20);
    sequenceDelay = Math.max(300, sequenceDelay - 10);
let randomNumber = Math.floor(Math.random() * buttonColours.length);

    let randomChosenColour = buttonColours[randomNumber];
    gamePattern.push(randomChosenColour);

    // Animate button
    $("#" + randomChosenColour).fadeOut(flashSpeed).fadeIn(flashSpeed);
    playSound(randomChosenColour);

    // Reset progress bar
    $("#progress-bar").css("width", "0%");
}

 
// Play sound
 
function playSound(name) {
    let audio = new Audio("sounds/" + name + ".mp3");
    audio.play();
}

 
// Button press animation
 
function animatePress(color) {
    $("#" + color).addClass("pressed");
    setTimeout(() => $("#" + color).removeClass("pressed"), 100);
}

 
// Reset game after game over
 
function resetGame() {
    level = 0;
    lives = 3;
    gamePattern = [];
    userClickedPattern = [];
    started = false;
    gameOver = false;
    flashSpeed = 500;
    sequenceDelay = 700;
    $("#progress-bar").css("width", "0%");
}

// Replay current sequence (after wrong input)
function showSequence() {
    userClickedPattern = [];
    for (let i = 0; i < gamePattern.length; i++) {
        setTimeout(() => {
            let color = gamePattern[i];
            $("#" + color).fadeOut(flashSpeed).fadeIn(flashSpeed);
            playSound(color);
        }, i * (sequenceDelay + flashSpeed * 2));
    }
}
