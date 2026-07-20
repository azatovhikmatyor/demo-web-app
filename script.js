let count = 0;
const countEl = document.getElementById('count');
const clickButton = document.getElementById('clickButton');

clickButton.addEventListener('click', () => {
    count += 1;
    countEl.textContent = count;
});
