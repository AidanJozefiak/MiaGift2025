//const answers = ['cabana', 'banter', 'stamina', 'porche', 'napkins'];
const answers = ['', '', '', '', ''];

document.querySelectorAll('.input-row').forEach((row, index) => {
    const input = row.querySelector('.check-input');
    const button = row.querySelector('.submit-btn');

    button.addEventListener('click', () => {
        if (input.value.toLowerCase().includes(answers[index])) {
            input.value = 'Correct!';
            input.disabled = true;
            button.disabled = true;

            input.classList.add('correct');
            button.classList.add('correct');

            checkAllCorrect();
        } else {
            input.value = 'Wrong!';
            input.disabled = true;
            button.disabled = true;
            input.classList.add('wrong');
            button.classList.add('wrong');

            setTimeout(() => {
                input.value = '';
                input.disabled = false;
                button.disabled = false;
                input.classList.remove('wrong');
                button.classList.remove('wrong');
            }, 1000);
        }
    });
});

function checkAllCorrect() {
    // select all input rows
    const rows = document.querySelectorAll('.input-row');

    // check if every row's input is disabled AND has 'correct' class
    const allCorrect = Array.from(rows).every(row => {
        const input = row.querySelector('.check-input');
        return input.disabled && input.classList.contains('correct');
    });

    if (allCorrect) {
        console.log('All answers are correct! You win!');
        const divMain = document.getElementById('main-header');
        divMain.innerHTML = "<h1>Good job!</h1><p>You solved all the puzzles! Hopefully you didn't need any hints...</p><p>But what does it mean...?</p><button type='button' class='done-btn'>...?</button>"
        const doneButton = document.querySelector('.done-btn');
        doneButton.addEventListener('click', () => {
            divMain.innerHTML = "<video  width='240' height='240' controls><source src='res/video.mp4' type='video/mp4'></video><p>Merry Christmas!</p><p>Apple gift card: XNFM562C6D34G39T</p>"
        });
    }
}

const title = document.getElementById('title');
const text = title.textContent;
title.textContent = ''; // clear original text

text.split('').forEach((char, i) => {
  const span = document.createElement('span');
  span.textContent = char === ' ' ? '\u00A0' : char; // preserve space
  span.classList.add('title-letter');
  span.style.animationDelay = `${i * 0.1}s`; // stagger
  title.appendChild(span);
});