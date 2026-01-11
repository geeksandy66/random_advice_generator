const randBtn = document.querySelector('.generate-quote');
const quote = document.querySelector('#quotes');

window.addEventListener('load', () => {
  quote.textContent = "Click the button to get a fresh quote ✨";
});

async function getAdvice() {
  try {
    const response = await fetch('https://api.apiverve.com/v1/advice', {
      headers: {
        'X-API-Key': 'fad7f57a-abea-4177-b33f-f9c41481f3cf'
      }
    });


    if(quote.length === 0){
        quote.textContent = "motivation is loading...."
    }

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data = await response.json();
    quote.textContent = `"${data.data.advice}"`;
  } catch (error) {
    console.error('Error fetching advice:', error.message);
  }
}



randBtn.addEventListener('click', getAdvice);



