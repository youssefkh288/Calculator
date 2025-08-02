const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if (value === 'C') {
            display.textContent = '0';

        } else if (value === '=') {
            try {
                let expression = display.textContent.replace(/%/g, '/100');
                display.textContent = eval(expression);
            } catch {
                display.textContent = 'Error';
            }

        } else {
            if (display.textContent === '0' && value !== '.' && value !== '%') {
                display.textContent = value;
            } else {
                display.textContent += value;
            }
        }
    });
});
