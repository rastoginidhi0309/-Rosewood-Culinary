function showFoodItems() {
  document.getElementById('splash-screen').style.display = 'none';
  document.getElementById('food-section').classList.remove('hidden');

  const foodItems = [
  { name: "Cheese Burger", img: "https://source.unsplash.com/200x150/?cheeseburger", price: 120 },
  { name: "Veg Pizza", img: "https://source.unsplash.com/200x150/?pizza", price: 200 },
  { name: "White Sauce Pasta", img: "https://source.unsplash.com/200x150/?pasta", price: 180 },
  { name: "Chicken Biryani", img: "https://source.unsplash.com/200x150/?biryani", price: 220 },
  { name: "Paneer Tikka", img: "https://source.unsplash.com/200x150/?paneer", price: 160 },
  { name: "Momos", img: "https://source.unsplash.com/200x150/?momos", price: 80 },
  { name: "Veg Sandwich", img: "https://source.unsplash.com/200x150/?sandwich", price: 70 },
  { name: "Fried Rice", img: "https://source.unsplash.com/200x150/?friedrice", price: 140 },
  { name: "Chole Bhature", img: "https://source.unsplash.com/200x150/?chole", price: 110 },
  { name: "Idli Sambar", img: "https://source.unsplash.com/200x150/?idli", price: 60 },
  { name: "Masala Dosa", img: "https://source.unsplash.com/200x150/?dosa", price: 90 },
  { name: "Aloo Paratha", img: "https://source.unsplash.com/200x150/?paratha", price: 100 },
  { name: "Rajma Chawal", img: "https://source.unsplash.com/200x150/?rajma", price: 130 },
  { name: "Veg Pulao", img: "https://source.unsplash.com/200x150/?pula



  const foodList = document.getElementById('food-list');

for (let i = 0; i < foodItems.length; i++) {
  const item = document.createElement('div');
  item.className = 'food-item';
  item.innerHTML = `
    <img src="${foodItems[i].img}" alt="${foodItems[i].name}">
    <h3>${foodItems[i].name}</h3>
    <p>₹${Math.floor(Math.random() * 300) + 50}</p>
  `;
  foodList.appendChild(item);
}

}
