const quotes = [
    "Don't trade your future for 5 minutes of pleasure.",
    "Champions are built when no one is watching.",
    "Control your urges, or they will control you.",
    "Success starts with self-discipline."
];
document.getElementById('quote').innerText = quotes[Math.floor(Math.random() * quotes.length)];

