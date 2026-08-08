document.addEventListener('DOMContentLoaded', function() {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    const menuButton = document.querySelector('.menu-button');
    if (menuButton) {
        menuButton.addEventListener('click', function() {
            alert('Menu button clicked!');
        });
    }
    const movieList = document.querySelector('.movie-list');
    if (!movieList) return;
    const currentPage = window.location.pathname.split('/').pop();
    const masterMovies = [
        { href: 'kaguya.html', img: 'kaguya.jpg', title: 'THE TALE OF<br/>THE PRINCESS KAGUYA', year: '2013' },
        { href: 'totoro.html', img: 'totoro.jpg', title: 'MY NEIGHBOR<br/>TOTORO', year: '1988' },
        { href: 'howl.html', img: 'howl.jpg', title: 'HOWL\'S MOVING<br/>CASTLE', year: '2004' },
        { href: 'ponyo.html', img: 'ponyo.jpg', title: 'PONYO', year: '2008' },
        { href: 'mononoke.html', img: 'mononoke.jpg', title: 'PRINCESS<br/>MONONOKE', year: '1997' },
        { href: 'nausicaa.html', img: 'nausicaa.jpg', title: 'NAUSICAÄ OF THE<br/>VALLEY OF THE WIND', year: '1984' }
    ];
    const currentMovieIndex = masterMovies.findIndex(movie => movie.href === currentPage);
    let orderedMovies = [];
    if (currentMovieIndex !== -1) {
        orderedMovies.push(masterMovies[currentMovieIndex]);
        for (let i = 0; i < masterMovies.length; i++) {
            if (i !== currentMovieIndex) {
                orderedMovies.push(masterMovies[i]);
            }
        }
    } else {
        orderedMovies = masterMovies;
    }
    movieList.innerHTML = '';
    orderedMovies.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'related-card';
        if (movie.href === currentPage) {
            card.innerHTML = `
                <img src="${movie.img}" alt="${movie.title}">
                <div>★ ★ ★ ★ ★</div>
                <b>${movie.title}</b>
                <small>${movie.year}</small>
            `;
        } else {
            card.innerHTML = `
                <a href="${movie.href}"><img src="${movie.img}" alt="${movie.title}"></a>
                <div>★ ★ ★ ★ ★</div>
                <b>${movie.title}</b>
                <small>${movie.year}</small>
            `;
        }
        movieList.appendChild(card);
    });
    const subtitle = document.querySelector('.meta');
    if (subtitle) {
        console.log("page subtitle loaded:", subtitle.innerText);
    }
});