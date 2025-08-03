document.getElementById("checkBtn").addEventListener("click", function () {
  const input = document.getElementById("numberInput").value;
  const condition = document.getElementById("condition");

  if (input === "") {
    alert("Please enter a number.");
    return;
  }

  const num = parseInt(input);

  if (num < 2) {
    alert("Please enter a valid number greater than or equal to 2.");
    return;
  }

  let isPrime = true;

  if (num === 2) {
    isPrime = true;
  } else {
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) {
        isPrime = false;
        break;
      }
    }
  }

  if (isPrime) {
    condition.style.color = "green"; 
    condition.innerText = `${num} is a prime number.`;
  } else {
    condition.style.color = "red";
    condition.innerText = `${num} is not a prime number.`;
  }
});
