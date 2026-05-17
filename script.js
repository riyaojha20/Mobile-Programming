function calculateResult() {

  let m1 = Number(document.getElementById("m1").value);
  let m2 = Number(document.getElementById("m2").value);
  let m3 = Number(document.getElementById("m3").value);
  let m4 = Number(document.getElementById("m4").value);
  let m5 = Number(document.getElementById("m5").value);
  let m6 = Number(document.getElementById("m6").value);
  let m7 = Number(document.getElementById("m7").value);
  let m8 = Number(document.getElementById("m8").value);

  let total = m1 + m2 + m3 + m4 + m5 + m6 + m7 + m8;

  document.getElementById("total").innerHTML = 
    "Total Marks = " + total;

  let result = document.getElementById("result");

  if (total > 700) {
    result.innerHTML = "Distinction";
    result.style.color = "green";
  }
  else if (total > 600) {
    result.innerHTML = "First Division";
    result.style.color = "blue";
  }
  else if (total > 500) {
    result.innerHTML = "Second Division";
    result.style.color = "orange";
  }
  else if (total >= 400) {
    result.innerHTML = "Third Division";
    result.style.color = "purple";
  }
  else {
    result.innerHTML = "Fail";
    result.style.color = "red";
  }
}