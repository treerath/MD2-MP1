document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Data from the image
    const dashboardData = {
        monthlyOrders: 131,
        customersChurn: 54,
        fertilizers: {
            a: 96,
            b: 17,
            c: 68,
            d: 47,
        },
        availableSegments: 72,
        availabilityPercentage: 48,
        plantedPlants: 1240,
        availablePlants: 1145,
        alerts: {
            critical: 6,
            warnings: 15,
            information: 22,
        },
        availableSpace: {
            current: 668,
            total: 3024,
        }
    };

    // 2. Function to update Fertilizer Bar Chart
    function updateFertilizerChart(fertilizerData) {
        const bars = {
            a: document.getElementById('fertilizer-a'),
            b: document.getElementById('fertilizer-b'),
            c: document.getElementById('fertilizer-c'),
            d: document.getElementById('fertilizer-d'),
        };

        for (const key in fertilizerData) {
            if (bars[key]) {
                const percentage = fertilizerData[key];
                const barElement = bars[key];
                
                // Set height for desktop view
                barElement.style.height = `${percentage}%`;

                // Set width for mobile view animation (via custom property)
                barElement.style.setProperty('--bar-width', `${percentage}%`);
                
                // Set data-value for the label
                barElement.setAttribute('data-value', percentage);
            }
        }
    }

    // 3. Main function to update all dashboard elements
    function updateDashboard(data) {
        // KPIs
        document.getElementById('monthly-orders').textContent = data.monthlyOrders;
        document.getElementById('customers-churn').textContent = data.customersChurn;

        // Fertilizer Bars - Call the dedicated function
        updateFertilizerChart(data.fertilizers);

        // Sidebar data
        document.getElementById('available-segments').textContent = data.availableSegments;
        
        // Donut Chart
        const donutChart = document.getElementById('availability-chart');
        donutChart.style.setProperty('--percentage', data.availabilityPercentage);
        document.getElementById('availability-percentage').textContent = `${data.availabilityPercentage}%`;

        // Summary
        document.getElementById('planted-plants').textContent = data.plantedPlants.toLocaleString();
        document.getElementById('available-plants').textContent = data.availablePlants.toLocaleString();
        
        // Alerts
        document.getElementById('critical-alerts').textContent = data.alerts.critical;
        document.getElementById('warning-alerts').textContent = data.alerts.warnings;
        document.getElementById('info-alerts').textContent = data.alerts.information;

        // Progress Bar
        const spaceProgressBar = document.getElementById('space-progress-bar');
        const spacePercentage = (data.availableSpace.current / data.availableSpace.total) * 100;
        spaceProgressBar.style.width = `${spacePercentage.toFixed(2)}%`;
        document.getElementById('space-label').textContent = `${data.availableSpace.current}/${data.availableSpace.total}`;
    }

    // 4. Initial call to update the dashboard with data
    updateDashboard(dashboardData);
});