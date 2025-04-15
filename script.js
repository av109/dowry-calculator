document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    document.getElementById('currentYear').textContent = new Date().getFullYear();

    const form = document.getElementById('dowryForm');
    const resultContainer = document.getElementById('resultContainer');
    const resultAmount = document.getElementById('resultAmount');
    const calculateBtn = document.getElementById('calculateBtn');
    const resetBtn = document.getElementById('resetBtn');

    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Show loading state
      calculateBtn.disabled = true;
      calculateBtn.innerHTML = '<svg class="spinner" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 2v4m0 12v4m6-10h4M2 12h4m13.657-5.657l-2.828 2.828m-9.9 9.9l-2.828 2.828" stroke-width="2" stroke-linecap="round"/></svg> Calculating...';
      
      // Simulate calculation delay
      setTimeout(() => {
        const formData = {
          age: parseInt(document.getElementById('age').value),
          salary: parseInt(document.getElementById('salary').value),
          house: document.getElementById('house').checked,
          car: document.getElementById('car').checked,
          area: document.getElementById('area').value,
          educationExpense: parseInt(document.getElementById('educationExpense').value)
        };

        const result = calculateDowry(formData);
        
        // Display result
        resultAmount.textContent = '₹' + result.toLocaleString();
        form.classList.add('hidden');
        resultContainer.classList.remove('hidden');
        
        // Reset button state
        calculateBtn.disabled = false;
        calculateBtn.textContent = 'Calculate Dowry';
      }, 800);
    });

    resetBtn.addEventListener('click', function() {
      form.reset();
      resultContainer.classList.add('hidden');
      form.classList.remove('hidden');
    });

    function calculateDowry({ age, salary, house, car, area, educationExpense }) {
      // INR-based fun logic
      let dowry = 50000; // base
      
      // Age: younger = higher, older = lower
      if (age < 25) dowry += (25 - age) * 2000;
      else dowry += Math.max(0, (35 - age)) * 500;

      // Salary: 10% of annual salary
      dowry += salary * 0.1;

      // House/Car bonuses
      if (house) dowry += 100000;
      if (car) dowry += 50000;

      // Urban gets a higher multiplier
      dowry *= area === 'urban' ? 1.15 : 1.0;

      // Education expense is directly added
      dowry += educationExpense;

      // Artistic: round to nearest 1000
      return Math.round(dowry / 1000) * 1000;
    }
  });