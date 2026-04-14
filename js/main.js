const resultField = document.getElementById("resultField");
const inputValueField = document.getElementById("inputValueField");
function convertValue() {
  const value = inputValueField.value;
  if (value == "") {
    resultField.innerHTML = "Enter A Value";
  } else if (isNaN(value)) {
    resultField.innerHTML = "Enter A Number";
  } else if (value == 0) {
    resultField.innerHTML = "Enter Any Number Rather Than Zero";
  } else if (value < 0) {
    resultField.innerHTML = "Enter A Positive Number";
  } else {
    resultField.innerHTML = value * 50 + " EGP";
  }

  return false;
}
