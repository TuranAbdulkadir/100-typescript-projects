interface Weather { city: string; temp: number; humidity: number; wind: number; icon: string; }
const cities: Record<string, Weather> = {
    london: { city: 'London', temp: 18, humidity: 65, wind: 12, icon: '🌧️' },
    paris: { city: 'Paris', temp: 22, humidity: 55, wind: 8, icon: '🌤️' },
    tokyo: { city: 'Tokyo', temp: 28, humidity: 70, wind: 15, icon: '☀️' },
    newyork: { city: 'New York', temp: 25, humidity: 60, wind: 20, icon: '⛅' },
    istanbul: { city: 'Istanbul', temp: 26, humidity: 50, wind: 10, icon: '☀️' },
};

function render(w: Weather): void {
    document.getElementById('result')!.innerHTML = `
    <div class="icon">${w.icon}</div>
    <div class="temp">${w.temp}°C</div>
    <div class="city">${w.city}</div>
    <div class="details">
      <div class="detail"><b>${w.humidity}%</b><span>Humidity</span></div>
      <div class="detail"><b>${w.wind} km/h</b><span>Wind</span></div>
    </div>
  `;
}

function search(): void {
    const city = (document.getElementById('city') as HTMLInputElement).value.toLowerCase();
    const weather = cities[city] || { city, temp: Math.floor(Math.random() * 30), humidity: Math.floor(Math.random() * 100), wind: Math.floor(Math.random() * 30), icon: ['☀️', '🌧️', '⛅', '🌤️'][Math.floor(Math.random() * 4)] };
    render(weather);
}

document.getElementById('city')!.addEventListener('keypress', (e) => e.key === 'Enter' && search());
