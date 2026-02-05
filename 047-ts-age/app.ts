function calc(): void {
    const dob = new Date((document.getElementById('dob') as HTMLInputElement).value);
    const now = new Date();
    let years = now.getFullYear() - dob.getFullYear();
    let months = now.getMonth() - dob.getMonth();
    let days = now.getDate() - dob.getDate();
    if (days < 0) { months--; days += 30; }
    if (months < 0) { years--; months += 12; }
    document.getElementById('result')!.textContent = `${years} years`;
    document.getElementById('details')!.textContent = `${months} months, ${days} days`;
}
