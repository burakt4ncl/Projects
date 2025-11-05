// Define fetchAPOD() function here 💖

const apodContainer = document.getElementById("apod-container");
const errorMessage = document.getElementById("error-message");


async function fetchAPOD(date) {
  errorMessage.textContent = ""; 
  apodContainer.innerHTML = 'Yükleniyor...';
  
  try {
    const response = await fetch(`https://api.nasa.gov/planetary/apod?date=${date}&api_key=DEMO_KEY`);

        if (!response.ok) {
        throw new Error (`Error: ${response.status}`)}
        else {
                const data = await response.json()
                apodContainer.innerHTML = `
                <img id="apod-image" src="${data.url}" alt="${data.title}" width="600">
                <div id="apod-info">
                <h2 id="apod-title">${data.title}</h2>
                    <p>${data.explanation}</p>
                </div>`;} }
  catch (error) {
            console.error("Fetch error:", error);
            document.getElementById("error-message").textContent = "Oops! Couldn't fetch the image. Please try again.";}
}

document.getElementById("birthdayForm").addEventListener("submit", function(event) {
  event.preventDefault();  
  const birthday = document.getElementById("birthday").value;  
  
  if (birthday) {
      fetchAPOD(birthday);
  } else {
      errorMessage.textContent = "Lütfen bir tarih seçin.";
  }
});