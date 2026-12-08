/**
 * Session 12 — Block 2 Track A: Resilient UX (Spinner + Auto-Dismissing Error Toast)
 */

const spinnerOverlay = document.getElementById("spinner-overlay");
const errorToast = document.getElementById("error-toast");
const cardsGrid = document.getElementById("cards-grid");
const statusText = document.getElementById("status-text");
const btnLoadFeed = document.getElementById("btn-load-feed");
const btnTriggerError = document.getElementById("btn-trigger-error");

let toastTimeoutId = null;

// TODO 1: show or hide the spinner
function setSpinner(isVisible) {
  spinnerOverlay.hidden = !isVisible;
}

// TODO 2: show the toast, then hide it after 4000ms
function showToast(message) {
  // Cancel the previous timer so it can't hide the new toast early
  clearTimeout(toastTimeoutId);

  errorToast.textContent = message;
  errorToast.hidden = false;

  toastTimeoutId = setTimeout(() => {
    errorToast.hidden = true;
  }, 4000);
}

// TODO 3: load the feed with try / catch / finally
// apiRequest() is expected to be defined elsewhere and to throw on failure
async function loadResilientFeed(endpoint) {
  setSpinner(true);
  statusText.textContent = "Loading...";

  try {
    const data = await apiRequest(endpoint);
    statusText.textContent = "Feed loaded.";
    // Render `data` into cardsGrid here, based on your API's response shape
    return data;
  } catch (error) {
    statusText.textContent = "Could not load the feed.";
    showToast(error.message);
  } finally {
    setSpinner(false);
  }
}