let url = 'https://catfact.ninja/fact';

async function getFacts() {
  try {
    let res = await axios.get(url);
    return res.data.fact;
  } catch (err) {
    console.log('error : ', e);
  }
}

const getFactBtn = document.querySelector('#getFact');
const container = document.querySelector('.facts');
getFactBtn.addEventListener('click', async () => {
  let fact = await getFacts();
  const paraFact = `<p>${fact}</p>`;
  container.innerHTML += paraFact;
  console.log(paraFact);
});
