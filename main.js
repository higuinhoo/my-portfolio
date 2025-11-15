const btn = document.querySelector('.menu-icon');
const sideBar = document.querySelector('.side-bar');


btn.addEventListener('click', () => {
  btn.classList.toggle('active');
});

const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
    (entries, obs) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active")
                obs.unobserve(entry.target)
            }
        })
    },
    { threshold: 0.4 }
)

reveals.forEach(reveal => {
  observer.observe(reveal);
});

