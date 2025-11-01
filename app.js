let submitBtn = document.querySelector('.submit-btn');
let equation = document.querySelector('#equation');
let ansContainer = document.querySelector('.answer-display')
let wrt = document.querySelector('select');

submitBtn.addEventListener('click', (e) => {
    e.preventDefault();
    let equationText = equation.value;
    let displayString = math.derivative(equationText, wrt.value).toTex({ implicit: 'hide' });
    displayString = displayString.replace(/\\cdot/g, '');
    katex.render(displayString, ansContainer, {
    throwOnError: false
});
})
