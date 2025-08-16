document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('schedule-container');

    // Hàm chính để tải dữ liệu và hiển thị
    const fetchAndRenderSchedule = async () => {
        try {
            const response = await fetch('schedule.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const scheduleData = await response.json();
            
            // Xóa nội dung cũ trước khi render
            container.innerHTML = ''; 

            scheduleData.forEach(dayData => {
                // Tạo cột cho mỗi ngày
                const dayColumn = document.createElement('div');
                dayColumn.className = 'day-column';
                
                const dayTitle = document.createElement('h2');
                dayTitle.textContent = dayData.day;
                dayColumn.appendChild(dayTitle);

                // Tạo các thẻ bữa ăn
                dayData.meals.forEach(meal => {
                    const mealCard = document.createElement('div');
                    mealCard.className = 'meal-card';

                    // Header của thẻ: Tên bữa, thời gian
                    const mealHeader = document.createElement('div');
                    mealHeader.className = 'meal-header';
                    mealHeader.innerHTML = `
                        <h3>${meal.name}</h3>
                        <span class="meal-time">${meal.time}</span>
                    `;
                    
                    // Chi tiết món ăn
                    const mealDetails = document.createElement('ul');
                    mealDetails.className = 'meal-details';
                    meal.details.forEach(item => {
                        const li = document.createElement('li');
                        li.textContent = `- ${item}`;
                        mealDetails.appendChild(li);
                    });
                    
                    // Gắn các phần tử vào thẻ bữa ăn
                    mealCard.appendChild(mealHeader);
                    mealCard.appendChild(mealDetails);
                    
                    // Gắn thẻ bữa ăn vào cột ngày
                    dayColumn.appendChild(mealCard);
                });
                
                // Gắn cột ngày vào container chính
                container.appendChild(dayColumn);
            });

        } catch (error) {
            container.innerHTML = `<p style="color: red;">Lỗi khi tải lịch trình: ${error.message}</p>`;
            console.error('Could not fetch schedule:', error);
        }
    };

    // Chạy hàm chính khi trang được tải
    fetchAndRenderSchedule();
});document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('schedule-container');

    // Hàm chính để tải dữ liệu và hiển thị
    const fetchAndRenderSchedule = async () => {
        try {
            const response = await fetch('schedule.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const scheduleData = await response.json();
            
            // Xóa nội dung cũ trước khi render
            container.innerHTML = ''; 

            scheduleData.forEach(dayData => {
                // Tạo cột cho mỗi ngày
                const dayColumn = document.createElement('div');
                dayColumn.className = 'day-column';
                
                const dayTitle = document.createElement('h2');
                dayTitle.textContent = dayData.day;
                dayColumn.appendChild(dayTitle);

                // Tạo các thẻ bữa ăn
                dayData.meals.forEach(meal => {
                    const mealCard = document.createElement('div');
                    mealCard.className = 'meal-card';

                    // Header của thẻ: Tên bữa, thời gian
                    const mealHeader = document.createElement('div');
                    mealHeader.className = 'meal-header';
                    mealHeader.innerHTML = `
                        <h3>${meal.name}</h3>
                        <span class="meal-time">${meal.time}</span>
                    `;
                    
                    // Chi tiết món ăn
                    const mealDetails = document.createElement('ul');
                    mealDetails.className = 'meal-details';
                    meal.details.forEach(item => {
                        const li = document.createElement('li');
                        li.textContent = `- ${item}`;
                        mealDetails.appendChild(li);
                    });
                    
                    // Gắn các phần tử vào thẻ bữa ăn
                    mealCard.appendChild(mealHeader);
                    mealCard.appendChild(mealDetails);
                    
                    // Gắn thẻ bữa ăn vào cột ngày
                    dayColumn.appendChild(mealCard);
                });
                
                // Gắn cột ngày vào container chính
                container.appendChild(dayColumn);
            });

        } catch (error) {
            container.innerHTML = `<p style="color: red;">Lỗi khi tải lịch trình: ${error.message}</p>`;
            console.error('Could not fetch schedule:', error);
        }
    };

    // Chạy hàm chính khi trang được tải
    fetchAndRenderSchedule();
});