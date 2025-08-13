const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');
menuBtn?.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('hide') === false;
  menuBtn.setAttribute('aria-expanded', String(open));
});


const sections = ['services','work','pricing','contact'];
const links = [...document.querySelectorAll('nav a')];
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      links.forEach(l=>l.classList.remove('active'));
      const id = entry.target.getAttribute('id');
      const link = links.find(l=>l.getAttribute('href') === '#' + id);
      link?.classList.add('active');
    }
  })
},{rootMargin:'-40% 0px -55% 0px', threshold:0});
sections.forEach(id=>{
  const el = document.getElementById(id);
  if(el) observer.observe(el);
});


const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');
form?.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());

  await new Promise(r=>setTimeout(r,700)); 
  form.reset();
  formMsg.textContent = 'Thanks! We\'ll get back to you within 24 hours.';
});


document.getElementById('year').textContent = new Date().getFullYear();