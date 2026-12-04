// Menu toggle (mobile)
const menubutton = document.getElementById('menubutton');
const navlinks = document.getElementById('navlinks');
menubutton.addEventListener('click', function () {
    navlinks.classList.toggle('open');
});

// Category filter (home page only)
const filterbox = document.getElementById('filters');
if (filterbox !== null) {
    const filters = document.querySelectorAll('.filter');
    const categories = document.querySelectorAll('.category');
    filterbox.addEventListener('click', function (e) {
        if (e.target.classList.contains('filter')) {
            const choice = e.target.getAttribute('data-filter');
            for (const button of filters) {
                button.classList.remove('active');
            }
            e.target.classList.add('active');
            for (const section of categories) {
                if (choice === 'all' || section.getAttribute('data-category') === choice) {
                    section.classList.remove('hidden');
                } else {
                    section.classList.add('hidden');
                }
            }
        }
    });

    // Quick view popup (event delegation on the page)
    const popup = document.getElementById('popup');
    document.body.addEventListener('click', function (e) {
        if (e.target.classList.contains('plus')) {
            const card = e.target.parentElement;
            const photo = card.firstElementChild;
            document.getElementById('popupimg').setAttribute('src', photo.getAttribute('src'));
            document.getElementById('popupname').textContent = card.children[1].textContent;
            document.getElementById('popupprice').textContent = card.children[2].textContent;
            popup.classList.add('show');
        }
        if (e.target.id === 'popupclose') {
            popup.classList.remove('show');
        }
    });

    // Hero slider
    const slideimg = document.getElementById('slideimg');
    const slides = [
        { file: 'images/ice-muffin.webp', name: 'Ice Muffin' },
        { file: 'images/kitkat-donut.webp', name: 'KitKat Donut' },
        { file: 'images/pineapple-cake.webp', name: 'Pineapple Cake' },
        { file: 'images/biscoff-tub-cake.webp', name: 'Biscoff Tub Cake' }
    ];
    let slideindex = 0;
        setInterval(function () {
        // Step 1: fade the old picture out
        slideimg.classList.add('fade');
        // Step 2: after 0.6 seconds, swap the picture and fade it back in
        setTimeout(function () {
            slideindex = (slideindex + 1) % slides.length;
            slideimg.setAttribute('src', slides[slideindex].file);
            slideimg.setAttribute('alt', slides[slideindex].name);
            slideimg.classList.remove('fade');
        }, 600);
    }, 3000);

    // Reviews slider
    const reviews = [
        { text: 'Amazing staff! I got two cakes sent from there and had a flawless experience, soooo happy!', name: 'Saniya G.' },
        { text: 'All the eatables are amazing! You can try absolutely anything.', name: 'Divya S.' },
        { text: 'Amazing service and products. Loved the cake design and the taste was superb.', name: 'Kanchan D.' }
    ];
    const reviewtext = document.getElementById('reviewtext');
    const reviewname = document.getElementById('reviewname');
    let reviewindex = 0;
    function showReview() {
        reviewtext.textContent = reviews[reviewindex].text;
        reviewname.textContent = reviews[reviewindex].name;
        reviewindex = (reviewindex + 1) % reviews.length;
    }
    showReview();
    setInterval(showReview, 5000);
}
