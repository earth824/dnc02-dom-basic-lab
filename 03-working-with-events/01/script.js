// --- Approach 1: HTML-attribute ---
// Edit index.html — add onsubmit="..." directly on <form id="form1">
// The handler should alert "Form is submitted"
// Don't forget to add return false; or event.preventDefault() to stop the page from reloading

// --- Approach 2: DOM property ---
const form2 = document.getElementById('form2')
// TODO: Assign a function to form2.onsubmit that alerts "Form is submitted"

// --- Approach 3: addEventListener ---
const form3 = document.getElementById('form3')
// TODO: Use addEventListener to attach a 'submit' handler that alerts "Form is submitted"

// --- Remove event handler (for Approach 3) ---
// TODO: Write the code to remove the event listener you added to form3
