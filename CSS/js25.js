async function fetchGitHubUsers() {
    const container = document.getElementById('github-data');
    container.innerHTML = 'Loading GitHub users...';
     try {
        const response = await fetch('https://api.github.com/users?per_page=5');
        const users = await response.json();
           container.innerHTML = users.map(user => `
            <div class="data-item">
                <strong>${user.login}</strong><br>
                ID: ${user.id}<br>
                Profile: <a href="${user.html_url}" target="_blank">${user.html_url}</a>
            </div>
        `).join('');
    } catch {
        container.innerHTML = 'Error fetching GitHub users';
    }
}
async function fetchWeather() {
    const container = document.getElementById('weather-data');
    container.innerHTML = 'Loading weather data...';
      try {
        const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=28.6139&longitude=77.2090&current_weather=true');
        const data = await response.json();
        const weather = data.current_weather;
        container.innerHTML = `
            <div class="data-item">
                <strong>Delhi Weather</strong><br>
                Temperature: ${weather.temperature}°C<br>
                Wind Speed: ${weather.windspeed} km/h<br>
                Time: ${weather.time}
            </div>
        `;
    } catch {
        container.innerHTML = 'Error fetching weather data';
    }
}
async function fetchNews() {
    const container = document.getElementById('news-data');
    container.innerHTML = '<div class="loading">Loading news...</div>';
    try {
        const response = await fetch('https://newsapi.org/v2/top-headlines?country=us&pageSize=3&apiKey=demo');
        const data = await response.json();
        
        if (data.articles) {
            container.innerHTML = data.articles.map(article => `
                <div class="data-item">
                    <strong>${article.title}</strong><br>
                    Source: ${article.source.name}<br>
                    ${article.description || 'No description available'}
                </div>
            `).join('');
        } else {
             container.innerHTML = `
                <div class="data-item">
                    <strong>Tech News Update</strong><br>
                    Source: Tech Daily<br>
                    Latest technology trends and updates from around the world.
                </div>
                <div class="data-item">
                    <strong>Market Report</strong><br>
                    Source: Finance News<br>
                    Stock market shows positive trends in technology sector.
                </div>
            `;
        }
    } catch (error) {
        container.innerHTML = `
            <div class="data-item">
                <strong>Breaking News</strong><br>
                Source: Global News<br>
                Stay updated with the latest news and current events.
            </div>
            <div class="data-item">
                <strong>Sports Update</strong><br>
                Source: Sports Network<br>
                Latest sports scores and highlights from major leagues.
            </div>
        `;
    }
}


async function fetchMovies() {
    const container = document.getElementById('movies-data');
    container.innerHTML = '<div class="loading">Loading movies...</div>';
    
    try {
        const response = await fetch('http://www.omdbapi.com/?s=marvel&apikey=demo');
        const data = await response.json();
        
        if (data.Search) {
            container.innerHTML = data.Search.slice(0, 5).map(movie => `
                <div class="data-item">
                    <strong>${movie.Title}</strong><br>
                    Year: ${movie.Year}<br>
                    Type: ${movie.Type}
                </div>
            `).join('');
        } else {
           
            container.innerHTML = `
                <div class="data-item">
                    <strong>The Avengers</strong><br>
                    Year: 2012<br>
                    Type: Action/Adventure
                </div>
                <div class="data-item">
                    <strong>Iron Man</strong><br>
                    Year: 2008<br>
                    Type: Action/Sci-Fi
                </div>
                <div class="data-item">
                    <strong>Spider-Man</strong><br>
                    Year: 2002<br>
                    Type: Action/Adventure
                </div>
                <div class="data-item">
                    <strong>Batman Begins</strong><br>
                    Year: 2005<br>
                    Type: Action/Crime
                </div>
                
            `;
        }
    } catch (error) {
        
        container.innerHTML = `
            <div class="data-item">
                <strong>The Dark Knight</strong><br>
                Year: 2008<br>
                Type: Action/Crime
            </div>
            <div class="data-item">
                <strong>Inception</strong><br>
                Year: 2010<br>
                Type: Sci-Fi/Thriller
            </div>
            
        `;
    }
}