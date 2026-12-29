
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700;800&display=swap');

/* GENERAL STYLING */
* {
    margin: 0;
    padding: 0;
    box- sizing: border - box;
scroll - behavior: smooth;
}

:root {
    --dark: #281914;
    --brown: #583729;
    --coffee: #966344;
    --gold: #c69b69;
    --cream: #f8f2e9;
    --white: #fffdf9;
    --light: #e9dac8;
}

body {
    font - family: 'DM Sans', sans - serif;
    background: var(--cream);
    color: var(--dark);
    line - height: 1.7;
}

/* NAVIGATION */
header {
    background: var(--dark);
    padding: 20px 8 %;
    position: sticky;
    top: 0;
    z - index: 1000;
    box - shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
}

nav {
    display: flex;
    justify - content: space - between;
    align - items: center;
}

.logo {
    font - family: 'Playfair Display', serif;
    color: var(--gold);
    font - size: 25px;
}

nav ul {
    display: flex;
    gap: 30px;
    list - style: none;
}

nav ul a {
    text - decoration: none;
    color: white;
    font - size: 14px;
    transition: 0.3s;
}

nav ul a:hover {
    color: var(--gold);
}

/* HERO */
.hero {
    min - height: 90vh;
    background:
    linear - gradient(rgba(25, 15, 10, .60), rgba(25, 15, 10, .70)),
        url("https://images.unsplash.com/photo-1445116572660-236099ec97a0")
    center / cover no - repeat;

    display: flex;
    justify - content: center;
    align - items: center;
    text - align: center;
    color: white;
    padding: 40px 20px;
}

.hero - content {
    max - width: 800px;
    animation: fadeUp 1s ease;
}

.welcome,
.section - label {
    color: var(--gold);
    font - size: 13px;
    font - weight: 700;
    letter - spacing: 4px;
    margin - bottom: 15px;
}

.hero h1 {
    font - family: 'Playfair Display', serif;
    font - size: clamp(45px, 7vw, 80px);
    line - height: 1.2;
    margin - bottom: 15px;
}

.hero h2 {
    color: var(--gold);
    font - family: 'Playfair Display', serif;
    font - style: italic;
    font - size: 30px;
    margin - bottom: 20px;
}

.hero - content > p: not(.welcome) {
    font - size: 17px;
    margin - bottom: 30px;
}

/* BUTTON */
.btn {
    display: inline - block;
    background: var(--gold);
    color: var(--dark);
    text - decoration: none;
    padding: 14px 32px;
    border - radius: 40px;
    font - weight: 700;
    transition: 0.4s;
}

.btn:hover {
    background: white;
    transform: translateY(-5px);
}

/* ABOUT SECTION */
.about {
    padding: 100px 15 %;
    text - align: center;
    background: var(--white);
}

.about h2,
.menu h2,
.contact h2 {
    font - family: 'Playfair Display', serif;
    color: var(--brown);
    font - size: clamp(30px, 4vw, 45px);
    margin - bottom: 25px;
}

.about p: not(.section - label) {
    max - width: 850px;
    margin: auto;
    color: #75645a;
    font - size: 16px;
    line - height: 2;
}

.about h3 {
    color: var(--coffee);
    font - family: 'Playfair Display', serif;
    font - style: italic;
    font - size: 23px;
    margin - top: 30px;
}

/* MENU SECTION */
.menu {
    padding: 100px 8 %;
    text - align: center;
    background: var(--cream);
}

.menu - intro {
    color: #827267;
    margin - bottom: 50px;
}

.menu - category {
    margin - bottom: 70px;
}

.menu - category h3 {
    font - family: 'Playfair Display', serif;
    font - size: 28px;
    color: var(--brown);
    margin - bottom: 30px;
    padding - bottom: 15px;
    border - bottom: 2px solid var(--light);
    display: inline - block;
}

/* MENU GRID */
.menu - container {
    display: grid;
    grid - template - columns: repeat(4, 1fr);
    gap: 25px;
}

/* MENU CARDS */
.menu - card {
    background: var(--white);
    padding: 30px 22px;
    border - radius: 15px;
    border: 1px solid #eee0ce;
    box - shadow: 0 8px 25px rgba(55, 35, 23, .06);
    transition: .4s ease;
}

.menu - card:hover {
    transform: translateY(-10px);
    box - shadow: 0 15px 35px rgba(55, 35, 23, .13);
}

.menu - card h4 {
    font - family: 'Playfair Display', serif;
    font - size: 21px;
    color: var(--brown);
    margin - bottom: 12px;
}

.menu - card p {
    font - size: 14px;
    color: #827267;
    margin - bottom: 18px;
    min - height: 65px;
}

.menu - card span {
    display: inline - block;
    color: var(--coffee);
    font - size: 17px;
    font - weight: 700;
}

/* CONTACT SECTION */
.contact {
    padding: 100px 20px;
    text - align: center;
    color: white;

    background:
    linear - gradient(rgba(40, 25, 20, .90), rgba(40, 25, 20, .90)),
        url("https://images.unsplash.com/photo-1495474472287-4d71bcdd2085")
    center / cover no - repeat;
}

.contact h2 {
    color: var(--gold);
}

.contact p: not(.section - label) {
    margin - bottom: 25px;
    color: #eee0ce;
}

/* FOOTER */
footer {
    background: #1c100d;
    color: #c9b6a5;
    text - align: center;
    padding: 30px 15px;
}

footer h3 {
    font - family: 'Playfair Display', serif;
    color: var(--gold);
    font - size: 24px;
    margin - bottom: 10px;
}

footer p {
    font - size: 13px;
    margin - top: 8px;
}

/* ANIMATION */
@keyframes fadeUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* TABLET */
@media(max - width: 1000px) {
    .menu - container {
        grid - template - columns: repeat(2, 1fr);
    }

    .about {
        padding: 80px 8 %;
    }
}

/* MOBILE */
@media(max - width: 600px) {
    header {
        padding: 18px 5 %;
    }

    nav {
        flex - direction: column;
        gap: 15px;
    }

    nav ul {
        gap: 15px;
        flex - wrap: wrap;
        justify - content: center;
    }

    nav ul a {
        font - size: 12px;
    }

    .hero {
        min - height: 75vh;
    }

    .hero h2 {
        font - size: 23px;
    }

    .menu - container {
        grid - template - columns: 1fr;
    }

    .menu {
        padding: 70px 6 %;
    }

    .menu - card p {
        min - height: auto;
    }

    .about,
    .contact {
        padding: 70px 7 %;
    }
}

/* REDUCED MOTION */
@media(prefers - reduced - motion: reduce) {
    *,
    *:: before,
    *::after {
        scroll - behavior: auto!important;
        animation: none!important;
        transition: none!important;
    }
}
