const quotes = [
    "Believe in yourself!",
    "Stay positive and happy.",
    "Never give up!",
    "Dream big and work hard.",
    "Success is no accident."
];

function getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    return quotes[randomIndex];
}

// Display a random quote in console
console.log("💡 Motivational Quote:", getRandomQuote());
