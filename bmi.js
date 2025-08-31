// BMI calculator logic
document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('bmi-form');
  const resultEl = document.getElementById('bmi-result');
  if(!form) return;

  form.addEventListener('submit', function(e){
    e.preventDefault();
    const h = parseFloat(document.getElementById('height').value);
    const w = parseFloat(document.getElementById('weight').value);
    if(isNaN(h) || isNaN(w) || h <= 0 || w <= 0){
      resultEl.hidden = false;
      resultEl.textContent = 'Please enter valid height and weight.';
      return;
    }
    // convert cm to meters
    const heightM = h > 10 ? h / 100 : h; // if user already used meters (e.g., 1.75) allow it
    const bmi = w / (heightM * heightM);
    const bmiRounded = Math.round(bmi * 10)/10;
    let category = '';
    if(bmi < 18.5) category = 'Underweight';
    else if(bmi < 25) category = 'Normal';
    else if(bmi < 30) category = 'Overweight';
    else category = 'Obese';

    resultEl.hidden = false;
    resultEl.innerHTML = `<strong>Your BMI is ${bmiRounded} — ${category}</strong>`;
  });
});
