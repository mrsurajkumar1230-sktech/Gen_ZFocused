chrome.runtime.onInstalled.addListener(() => {
    chrome.storage.local.set({ isLocked: false, endTime: 0 });
});

chrome.alarms.onAlarm.addListener((alarm) => {
    if (alarm.name === "checkTimer") {
        chrome.storage.local.get(["endTime"], (data) => {
            if (Date.now() >= data.endTime) {
                chrome.storage.local.set({ isLocked: false });
                chrome.alarms.clear("checkTimer");
            }
        });
    }
});

