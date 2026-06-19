"use strict";
const API_URL = "https://dummyjson.com/quotes/random";
const quoteTextEl = document.getElementById("quote-text");
const quoteAuthorEl = document.getElementById("quote-author");
const newQuoteBtn = document.getElementById("new-quote-btn");
function getRandomQuote() {
    newQuoteBtn.disabled = true;
    newQuoteBtn.innerText = "Loading...";
    quoteTextEl.innerText = "Fetching a fresh quote for you...";
    quoteAuthorEl.innerText = "";
    fetch(API_URL)
        .then((response) => {
        if (!response.ok) {
            throw new Error(`Server responded with status: ${response.status}`);
        }
        return response.json();
    })
        .then((rawData) => {
        const data = rawData;
        quoteTextEl.innerText = `"${data.quote}"`;
        quoteAuthorEl.innerText = `.auth === ${data.author}`;
    })
        .catch((error) => {
        quoteTextEl.innerText = "OMG! Failed to fetch a quote. Please check your connection.";
        quoteAuthorEl.innerText = "Error";
        console.error(error);
    })
        .finally(() => {
        newQuoteBtn.disabled = false;
        newQuoteBtn.innerText = "Get New Quote";
    });
}
newQuoteBtn.addEventListener("click", getRandomQuote);
getRandomQuote();
