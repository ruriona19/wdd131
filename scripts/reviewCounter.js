// Find the page element where the counter will be displayed.
const counter = document.querySelector("#reviewCount");

// Read the parameters the form sent in the review.html URL.
const params = new URLSearchParams(window.location.search);

// Define the fields that must be present to consider a review submitted.
const requiredFields = ["productName", "overallRating", "installationDate"];

// Check that each required field is in the URL and has a non-empty value.
let submittedSuccessfully = true;

for (const field of requiredFields) {
    const fieldIsInUrl = params.has(field);
    const fieldHasValue = params.get(field) !== "";

    if (!fieldIsInUrl || !fieldHasValue) {
        submittedSuccessfully = false;
        break;
    }
}

// Read the previously stored total from localStorage; it returns null if none exists.
const storedCount = localStorage.getItem("reviewCount");

// Convert the stored total to a number, or start at zero if none exists yet.
let previousCount = 0;

if (storedCount !== null) {
    previousCount = Number(storedCount);
}

// Add one review only when the URL contains the required fields.
const currentCount = submittedSuccessfully ? previousCount + 1 : previousCount;

// Persist the updated total in the browser when a review was submitted.
if (submittedSuccessfully) {
    localStorage.setItem("reviewCount", String(currentCount));
}

// Display the current total in the counter element.
counter.textContent = String(currentCount);