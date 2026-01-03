const resultInput = document.getElementById('passwordResult');
const lengthSlider = document.getElementById('lengthSlider');
const lengthVal = document.getElementById('lengthVal');
const generateBtn = document.getElementById('generateBtn');

const chars = {
    upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lower: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    symbols: "!@#$%^&*()_+~`|}{[]:;?><,./-="
};

lengthSlider.oninput = () => lengthVal.innerText = lengthSlider.value;

generateBtn.onclick = () => {
    let charset = "";
    if (document.getElementById('upper').checked) charset += chars.upper;
    if (document.getElementById('lower').checked) charset += chars.lower;
    if (document.getElementById('numbers').checked) charset += chars.numbers;
    if (document.getElementById('symbols').checked) charset += chars.symbols;

    if (charset === "") return alert("Please select at least one option!");

    let password = "";
    for (let i = 0; i < lengthSlider.value; i++) {
        password += charset[Math.floor(Math.random() * charset.length)];
    }
    resultInput.value = password;
};