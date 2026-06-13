// The sequence of your apology
const messages = [
    "Hello Bebe",
    "I couldn't sleep properly last night.",
    "I wanted to apologize properly for earlier.",
    "Tama ka, I should have just been honest.",
    "Sana sinabi ko na lang na antok na ako.",
    "And that I was too tired to continue watching.",
    "Instead of just dozing off while we were watching.",
    "I know why you're upset, and your feelings are completely valid.",
    "I can't really think of a good excuse, but I just want you to know that it wasn't intentional.",
    "I hope you can forgive me, and don't be too mad at me.",
    "I promise to communicate better with you next time.",
    "Sorry na, Bebe :("
];

let currentIndex = 0;
const textElement = document.getElementById("message-text");
const hintElement = document.getElementById("hint-text");
let isAnimating = false;

document.body.addEventListener("click", () => {
    // Prevent skipping if the text is still fading
    if (isAnimating) return; 

    // Hide the hint after the first click
    if (currentIndex === 0) {
        hintElement.style.opacity = 0;
    }

    if (currentIndex < messages.length - 1) {
        isAnimating = true;
        textElement.style.opacity = 0; // Fade out current text
        
        setTimeout(() => {
            currentIndex++;
            textElement.innerText = messages[currentIndex];
            textElement.style.opacity = 1; // Fade in new text
            isAnimating = false;

            // If it reaches the final message, trigger the falling flowers
            if (currentIndex === messages.length - 1) {
                startFlowers();
            }
        }, 800); // 800ms matches the CSS transition time
    }
});

// Function to create the flower shower
function startFlowers() {
    // Creates a new flower every 300 milliseconds
    setInterval(createFlower, 300);
}

function createFlower() {
    const flower = document.createElement("div");
    flower.classList.add("flower");
    
    // Randomly pick between a few flower emojis
    const flowers = ["🌸", "🌷", "🌺", "💮", "🏵️", "🌼", "🍀", "🌹"];
    flower.innerText = flowers[Math.floor(Math.random() * flowers.length)];
    
    // Randomize starting horizontal position
    flower.style.left = Math.random() * 100 + "vw";
    
    // Randomize falling speed (between 6 to 10 seconds)
    const fallDuration = Math.random() * 4 + 6; 
    flower.style.animationDuration = fallDuration + "s";
    
    // Randomize flower size slightly
    const size = Math.random() * 1 + 1.2;
    flower.style.fontSize = size + "rem";

    document.body.appendChild(flower);

    // Remove the flower element from the code after it finishes falling to prevent lag
    setTimeout(() => {
        flower.remove();
    }, fallDuration * 1000);
}