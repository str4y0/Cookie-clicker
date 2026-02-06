const shotbtn = document.querySelector('#Gun');
const amount = document.querySelector('h1');
shotcounter=0;

shotbtn.addEventListener('click', function() {
	shotcounter += 1;
	amount.textContent = 'Shots Fired: ' + shotcounter;
});

