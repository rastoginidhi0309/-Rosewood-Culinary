// ========== Voice Search Function ==========
function startVoice() {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = 'en-IN';
  recognition.onresult = function(event) {
    const transcript = event.results[0][0].transcript;
    document.getElementById("searchBar").value = transcript;
  };
  recognition.start();
}

// ========== Add to Cart ==========
function placeOrder(button, productName, price) {
  alert(`Order placed for: ${productName} (₹${price}) ✅`);
}

// ========== Contact Form Submission ==========
function submitForm(event) {
  event.preventDefault();
  alert("Thank you for your feedback! ✅");
  event.target.reset();
}

// ========== Image Slider ==========
const images = [
  "images/banner1.jpg",
  "images/banner2.jpg",
  "images/banner3.jpg"
];
let sliderIndex = 0;
setInterval(() => {
  sliderIndex = (sliderIndex + 1) % images.length;
  document.getElementById("sliderImage").src = images[sliderIndex];
}, 3000);