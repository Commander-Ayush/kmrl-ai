// Train data
const trainData = [
    { id: 'Train_01', fitness: 13, jobCard: 'Closed', branding: 'High', mileage: 43, cleaning: 'Occupied', bay: 10 },
    { id: 'Train_02', fitness: -4, jobCard: 'Open', branding: 'Low', mileage: 94, cleaning: 'Available', bay: 10 },
    { id: 'Train_03', fitness: -2, jobCard: 'Open', branding: 'Low', mileage: 138, cleaning: 'Occupied', bay: 5 },
    { id: 'Train_04', fitness: -3, jobCard: 'Open', branding: 'High', mileage: 30, cleaning: 'Occupied', bay: 3 },
    { id: 'Train_05', fitness: -4, jobCard: 'Closed', branding: 'Low', mileage: 121, cleaning: 'Available', bay: 5 },
    { id: 'Train_06', fitness: 19, jobCard: 'Closed', branding: 'None', mileage: 149, cleaning: 'Available', bay: 4 },
    { id: 'Train_07', fitness: 22, jobCard: 'Open', branding: 'Medium', mileage: 65, cleaning: 'Occupied', bay: 9 },
    { id: 'Train_08', fitness: 5, jobCard: 'Closed', branding: 'High', mileage: 34, cleaning: 'Available', bay: 8 },
    { id: 'Train_09', fitness: 11, jobCard: 'Closed', branding: 'Low', mileage: 50, cleaning: 'Occupied', bay: 7 },
    { id: 'Train_10', fitness: -1, jobCard: 'Open', branding: 'Medium', mileage: 97, cleaning: 'Occupied', bay: 1 },
    { id: 'Train_11', fitness: 8, jobCard: 'Closed', branding: 'High', mileage: 42, cleaning: 'Available', bay: 2 },
    { id: 'Train_12', fitness: 30, jobCard: 'Closed', branding: 'Medium', mileage: 61, cleaning: 'Occupied', bay: 6 },
    { id: 'Train_13', fitness: 25, jobCard: 'Closed', branding: 'Low', mileage: 88, cleaning: 'Available', bay: 10 },
    { id: 'Train_14', fitness: 17, jobCard: 'Open', branding: 'High', mileage: 71, cleaning: 'Occupied', bay: 4 },
    { id: 'Train_15', fitness: 4, jobCard: 'Closed', branding: 'None', mileage: 29, cleaning: 'Available', bay: 9 },
    { id: 'Train_16', fitness: 16, jobCard: 'Closed', branding: 'Medium', mileage: 139, cleaning: 'Available', bay: 1 },
    { id: 'Train_17', fitness: 21, jobCard: 'Closed', branding: 'High', mileage: 128, cleaning: 'Occupied', bay: 7 },
    { id: 'Train_18', fitness: -5, jobCard: 'Open', branding: 'Low', mileage: 46, cleaning: 'Occupied', bay: 3 },
    { id: 'Train_19', fitness: 12, jobCard: 'Closed', branding: 'Medium', mileage: 53, cleaning: 'Available', bay: 8 },
    { id: 'Train_20', fitness: 9, jobCard: 'Closed', branding: 'High', mileage: 74, cleaning: 'Occupied', bay: 2 },
    { id: 'Train_21', fitness: -3, jobCard: 'Open', branding: 'Medium', mileage: 33, cleaning: 'Available', bay: 6 },
    { id: 'Train_22', fitness: 27, jobCard: 'Closed', branding: 'Low', mileage: 108, cleaning: 'Occupied', bay: 5 },
    { id: 'Train_23', fitness: 6, jobCard: 'Closed', branding: 'None', mileage: 120, cleaning: 'Available', bay: 10 },
    { id: 'Train_24', fitness: 14, jobCard: 'Open', branding: 'High', mileage: 55, cleaning: 'Occupied', bay: 4 },
    { id: 'Train_25', fitness: 2, jobCard: 'Closed', branding: 'Medium', mileage: 36, cleaning: 'Available', bay: 9 }
];

// Fitness Certificate Chart
const fitnessCtx = document.getElementById('fitnessChart').getContext('2d');

// Group fitness data by ranges
const fitnessRanges = {
    'Expired': trainData.filter(t => t.fitness < 0).length,
    '0-7 days': trainData.filter(t => t.fitness >= 0 && t.fitness <= 7).length,
    '8-15 days': trainData.filter(t => t.fitness >= 8 && t.fitness <= 15).length,
    '16-25 days': trainData.filter(t => t.fitness >= 16 && t.fitness <= 25).length,
    '25+ days': trainData.filter(t => t.fitness > 25).length
};

new Chart(fitnessCtx, {
    type: 'bar',
    data: {
        labels: Object.keys(fitnessRanges),
        datasets: [{
            data: Object.values(fitnessRanges),
            backgroundColor: ['#ff4757', '#ffa502', '#ffa502', '#2ed573', '#2ed573'],
            borderRadius: 8,
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false }
        },
        scales: {
            y: { beginAtZero: true, grid: { display: false } },
            x: { grid: { display: false } }
        }
    }
});

// Job Card Chart
const jobCardCtx = document.getElementById('jobCardChart').getContext('2d');
const jobCardData = {
    'Pending (Open)': trainData.filter(t => t.jobCard === 'Open').length,
    'Ready (Closed)': trainData.filter(t => t.jobCard === 'Closed').length
};

new Chart(jobCardCtx, {
    type: 'doughnut',
    data: {
        labels: Object.keys(jobCardData),
        datasets: [{
            data: Object.values(jobCardData),
            backgroundColor: ['#ff4757', '#2ed573'],
            borderWidth: 3,
            borderColor: '#fff'
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: 'bottom' }
        }
    }
});

// Branding Chart
const brandingCtx = document.getElementById('brandingChart').getContext('2d');
const brandingData = {
    'High': trainData.filter(t => t.branding === 'High').length,
    'Medium': trainData.filter(t => t.branding === 'Medium').length,
    'Low': trainData.filter(t => t.branding === 'Low').length,
    'None': trainData.filter(t => t.branding === 'None').length
};

new Chart(brandingCtx, {
    type: 'bar',
    data: {
        labels: Object.keys(brandingData),
        datasets: [{
            data: Object.values(brandingData),
            backgroundColor: ['#ff4757', '#ffa502', '#2ed573', '#95a5a6'],
            borderRadius: 8,
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false }
        },
        scales: {
            y: { beginAtZero: true, grid: { display: false } },
            x: { grid: { display: false } }
        }
    }
});

// Mileage Scatter Chart
const mileageCtx = document.getElementById('mileageChart').getContext('2d');
const avgMileage = trainData.reduce((sum, t) => sum + t.mileage, 0) / trainData.length;

new Chart(mileageCtx, {
    type: 'scatter',
    data: {
        datasets: [{
            label: 'Train Mileage',
            data: trainData.map((t, i) => ({
                x: i + 1,
                y: t.mileage,
                backgroundColor: t.mileage > avgMileage + 20 ? '#ff4757' :
                    t.mileage < avgMileage - 20 ? '#ffa502' : '#2ed573'
            })),
            backgroundColor: trainData.map(t =>
                t.mileage > avgMileage + 20 ? '#ff4757' :
                    t.mileage < avgMileage - 20 ? '#ffa502' : '#2ed573'
            ),
            pointRadius: 6,
            pointHoverRadius: 8
        }, {
            label: 'Average Line',
            data: [{ x: 0, y: avgMileage }, { x: 26, y: avgMileage }],
            type: 'line',
            borderColor: '#1e3c72',
            borderDash: [5, 5],
            pointRadius: 0,
            fill: false
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {
                title: { display: true, text: 'Train Number' },
                min: 0, max: 26
            },
            y: {
                title: { display: true, text: 'Mileage (1000 km)' },
                beginAtZero: true
            }
        }
    }
});

// Cleaning Chart
const cleaningCtx = document.getElementById('cleaningChart').getContext('2d');
const cleaningData = {
    'Occupied (In Process)': trainData.filter(t => t.cleaning === 'Occupied').length,
    'Available': trainData.filter(t => t.cleaning === 'Available').length
};

new Chart(cleaningCtx, {
    type: 'bar',
    data: {
        labels: Object.keys(cleaningData),
        datasets: [{
            data: Object.values(cleaningData),
            backgroundColor: ['#ffa502', '#2ed573'],
            borderRadius: 8,
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false }
        },
        scales: {
            y: { beginAtZero: true, grid: { display: false } },
            x: { grid: { display: false } }
        }
    }
});

// Add click handlers for drill-down functionality
document.querySelectorAll('canvas').forEach(canvas => {
    canvas.style.cursor = 'pointer';
    canvas.addEventListener('click', function (e) {
        alert('Drill-down functionality: This would show detailed train-wise data for ' + this.id.replace('Chart', ''));
    });
});