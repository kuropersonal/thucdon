document.addEventListener('DOMContentLoaded', () => {
 const scheduleContainer = document.getElementById('schedule-container');
 const weightChartCanvas = document.getElementById('weightChart');
 const weightGoalSpan = document.getElementById('weight-goal');

 // ---- PHẦN LỊCH TRÌNH ĂN UỐNG ----
 const fetchAndRenderSchedule = async () => {
 try {
 const response = await fetch('schedule.json');
 if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
 const scheduleData = await response.json();

 scheduleContainer.innerHTML = '';

 scheduleData.forEach(dayData => {
 const dayColumn = document.createElement('div');
 dayColumn.className = 'day-column';

 const dayTitle = document.createElement('h2');
 dayTitle.textContent = dayData.day;
 dayColumn.appendChild(dayTitle);

 dayData.meals.forEach(meal => {
 const mealCard = document.createElement('div');
 mealCard.className = 'meal-card';

 mealCard.innerHTML = `
 <div class="meal-header">
 <h3>${meal.name}</h3>
 <span class="meal-time">${meal.time}</span>
 </div>
 <ul class="meal-details">
 ${meal.details.map(item => `<li>- ${item}</li>`).join('')}
 </ul>
 `;

 dayColumn.appendChild(mealCard);
 });

 scheduleContainer.appendChild(dayColumn);
 });

 } catch (error) {
 scheduleContainer.innerHTML = `<p style="color: red;">Lỗi khi tải lịch trình: ${error.message}</p>`;
 console.error('Could not fetch schedule:', error);
 }
 };

 // ---- PHẦN THEO DÕI CÂN NẶNG VÀ BIỂU ĐỒ ----
 const fetchAndRenderWeightData = async () => {
 try {
 const response = await fetch('weight_data.json');
 if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
 const weightData = await response.json();

 // Sắp xếp dữ liệu theo ngày
 weightData.sort((a, b) => new Date(a.date) - new Date(b.date));

 const dates = weightData.map(item => new Date(item.date).toLocaleDateString('vi-VN'));
 const weights = weightData.map(item => item.weight);


 weightGoalSpan.textContent = '88';

 // Vẽ biểu đồ
 new Chart(weightChartCanvas, {
 type: 'line',
 data: {
 labels: dates,
 datasets: [{
 label: 'Cân Nặng (kg)',
 data: weights,
 borderColor: 'rgba(54, 162, 235, 1)',
 borderWidth: 2,
 fill: false
 }]
 },
 options: {
 scales: {
 y: {
 beginAtZero: false
 }
 }
 }
 });

 } catch (error) {
 document.getElementById('weight-tracking').innerHTML = `<p style="color: red;">Lỗi khi tải dữ liệu cân nặng hoặc vẽ biểu đồ: ${error.message}</p>`;
 console.error('Could not fetch weight data:', error);
 }
 };

 // ---- GỌI CÁC HÀM KHỞI TẠO ----
 fetchAndRenderSchedule();
 fetchAndRenderWeightData();
});