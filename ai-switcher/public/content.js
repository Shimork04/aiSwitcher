console.log("Script Content Loaded");

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log("Received:", request);

  if (request.type === "GET_CHAT") {
    sendResponse({
      text: document.body.innerText.substring(0, 1000)
    });
  }

  return true;
});

