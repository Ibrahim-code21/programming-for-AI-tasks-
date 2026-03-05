window.addEventListener('DOMContentLoaded', () => {
    const weatherInfo = document.querySelector('.weather-info');
    if (weatherInfo) {
        const desc = document.querySelector('.desc').textContent.toLowerCase();
        const body = document.body;

        if (desc.includes('clear')) body.className = 'clear';
        else if (desc.includes('cloud')) body.className = 'clouds';
        else if (desc.includes('rain') || desc.includes('drizzle')) body.className = 'rain';
        else if (desc.includes('snow')) body.className = 'snow';
        else if (desc.includes('thunder')) body.className = 'thunderstorm';
        else if (desc.includes('mist') || desc.includes('fog') || desc.includes('haze')) body.className = 'mist';
        else body.className = '';
    }
});