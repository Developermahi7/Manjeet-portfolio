const ctx = document.getElementById('radarChart');

new Chart(ctx, {
    type: 'radar',
    data: {
        labels: ['C#', '.NET Core', 'SQL', 'Security', 'REST APIs', 'Architecture'],
        datasets: [{
            label: 'Skill Level',
            data: [95, 90, 92, 88, 93, 85],
            borderColor: 'cyan',
            backgroundColor: 'rgba(0,255,255,0.2)'
        }]
    },
    options: {
        scales: {
            r: {
                angleLines: { color: 'cyan' },
                grid: { color: '#1e293b' },
                pointLabels: { color: 'white' }
            }
        }
    }
});