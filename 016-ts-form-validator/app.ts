const validators: Record<string, (v: string) => string> = {
    name: (v) => v.length < 2 ? 'Name must be at least 2 characters' : '',
    email: (v) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Invalid email' : '',
    pass: (v) => v.length < 6 ? 'Password must be at least 6 characters' : '',
    pass2: (v) => v !== (document.getElementById('pass') as HTMLInputElement).value ? 'Passwords do not match' : '',
};

function checkField(input: HTMLInputElement, field: string): void {
    const error = validators[field](input.value);
    document.getElementById(field + 'Err')!.textContent = error;
    input.classList.toggle('valid', !error && input.value.length > 0);
    input.classList.toggle('invalid', !!error);
}

function validate(e: Event): boolean {
    e.preventDefault();
    let valid = true;
    ['name', 'email', 'pass', 'pass2'].forEach(field => {
        const input = document.getElementById(field) as HTMLInputElement;
        checkField(input, field);
        if (input.classList.contains('invalid') || !input.value) valid = false;
    });
    if (valid) alert('Form submitted successfully!');
    return false;
}
