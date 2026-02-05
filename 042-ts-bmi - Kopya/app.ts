function calc(): void {
    const weight = parseFloat((document.getElementById('weight') as HTMLInputElement).value);
    const height = parseFloat((document.getElementById('height') as HTMLInputElement).value) / 100;
    if (!weight || !height) return;
    const bmi = weight / (height * height);
    document.getElementById('result')!.textContent = bmi.toFixed(1);
    const cat = document.getElementById('category')!;
    if (bmi < 18.5) { cat.textContent = 'Underweight'; cat.style.background = '#3498db'; }
    else if (bmi < 25) { cat.textContent = 'Normal'; cat.style.background = '#27ae60'; }
    else if (bmi < 30) { cat.textContent = 'Overweight'; cat.style.background = '#f39c12'; }
    else { cat.textContent = 'Obese'; cat.style.background = '#e74c3c'; }
    cat.style.color = '#fff';
}
