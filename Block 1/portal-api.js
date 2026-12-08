/**
 * Session 12 — Block 1 Core Lab
 * Copy this file to `block-1/portal-api.js` before writing code:
 *   cp block-1/starter.js block-1/portal-api.js
 */

const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=6";
const BROKEN_URL = "https://jsonplaceholder.typicode.com/bad-endpoint-404";

const statusEl = document.getElementById("status-bar");
const cardsContainer = document.getElementById("cards-container");
const btnRefresh = document.getElementById("btn-refresh");
const btnTest404 = document.getElementById("btn-test-404");

/**
 * TODO 1: Implement fetchPortalFeed(url)
 *  1. Set statusEl.textContent to "State: LOADING...", remove any error styling,
 *     and clear cardsContainer.innerHTML before starting the request.
 *  2. Inside a try { ... } catch (error) { ... } block:
 *     - Call await fetch(url, { headers: { Accept: "application/json" } }).
 *     - Check if (!response.ok) and throw new Error(`HTTP Error ${response.status}`).
 *     - Parse the JSON body with await response.json().
 *     - Update statusEl.textContent with the loaded item count (e.g. `State: SUCCESS (${items.length} items)`).
 *     - Render <article class="card"> elements inside cardsContainer showing id, title, and body.
 *  3. Inside catch (error):
 *     - Update statusEl.textContent to `State: ERROR (${error.message})` and add class "is-error".
 *     - Render a clear error message inside cardsContainer.
 */
async function fetchPortalFeed(url) {
  statusEl.textContent = "Loading...";
  cardsContainer.innerHTML = "";

  try {
    const res = await fetch(url, { headers: { Accept: "application/json" } });
    if (!res.ok) {
        throw new Error(`HTTP Error ${response.status}`);
    }
    const items = await res.json();
    statusEl.textContent = `State: SUCCESS (${items.length} items)`;
    cardsContainer = "";
    items.map(i => {
        cardsContainer = `
            <article class="card">
                <p class = "card-head">${i.id}</p>
                <p class = "card-title">${i.title}</p>
                <p class = "card-desc">${i.body}</p>
            </article>
        `
    });



  } catch (err) {
    statusEl.innerHTML = `<p class="is-error"> State: ERROR (${err.message}) </p>`
    cardsContainer.innerHTML = `Error ${err.message}`
  }
}

/**
 * TODO 2: Wire click event listeners to #btn-refresh and #btn-test-404
 *  - Clicking #btn-refresh should call fetchPortalFeed(API_URL)
 *  - Clicking #btn-test-404 should call fetchPortalFeed(BROKEN_URL)
 */
btnRefresh.addEventListener("click", () => {
    fetchPortalFeed(API_URL);
})

btnTest404.addEventListener("click", () => {
    fetchPortalFeed(BROKEN_URL);
})
/**
 * TODO 3: Trigger an initial feed load when the page opens
 */

fetchPortalFeed(API_URL)