let submitBtn = document.querySelector('.submit-btn');
let equation = document.querySelector('#equation');
let ansContainer = document.querySelector('.answer-display')
let wrt = document.querySelector('select');

submitBtn.addEventListener('click', (e) => {
    e.preventDefault();
    let equationText = equation.value.trim();
    try {
        let node = math.derivative(equationText, wrt.value);
        let displayString = node.toTex({ implicit: 'hide' }).replace(/\\cdot/g, '');
        katex.render(displayString, ansContainer, { throwOnError: false });
    } catch (err) {
        ansContainer.innerHTML = `<span style="color:red;">Invalid equation</span>`;
        console.error(err);
    }
});
