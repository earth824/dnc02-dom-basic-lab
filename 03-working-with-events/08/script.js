const phone = document.getElementById('phone')
const checkBtn = document.getElementById('checkBtn')
const message = document.getElementById('message')

checkBtn.addEventListener('click', () => {
  const value = phone.value

  // TODO 1: If the input is empty, show "Phone Number is required" in #message and stop

  // TODO 2: If the value contains non-numeric characters, show "Phone Number is invalid" and stop
  // Hint: use a regex like /^\d+$/

  // TODO 3: If the length is not 10, show "Invalid length" and stop

  // TODO 4: If all checks pass, alert "Your number is valid"
})
