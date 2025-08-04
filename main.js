function nav() {
    
    const navBars = document.getElementById('navBars');
    const navOptions = document.getElementById('navOptions');
    const navLog = document.getElementById('navLog');

    navBars.addEventListener('click', () => {
        navOptions.classList.toggle('show');
        navLog.classList.toggle('show');
    })

    window.addEventListener("scroll", function() {
        const nav = document.getElementById("nav");
        nav.classList.toggle("scrolled", window.scrollY > 100);
    });

}

nav();