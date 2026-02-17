document.getElementById('start').addEventListener('click', () => {
    const hours = document.getElementById('hours').value;
    const endTime = Date.now() + (hours * 3600 * 1000);
    chrome.storage.local.set({ isLocked: true, endTime: endTime }, () => {
        chrome.alarms.create("checkTimer", { periodInMinutes: 1 });
        alert("Shield Activated! No turning back.");
    });
});

document.getElementById('emergency').addEventListener('click', () => {
    const code = prompt("Enter Buddy Code:");
    if (code === "0000") { // Default buddy code
        chrome.storage.local.set({ isLocked: false, endTime: 0 });
        alert("Unlocked.");
    } else {
        alert("Wrong code! Stay focused.");
    }
});
                                                                            
})