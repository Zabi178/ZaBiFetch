document.addEventListener('DOMContentLoaded', () => {
  document.querySelector('footer p').textContent = `© ${new Date().getFullYear()} ZaBiTech`;
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      e.preventDefault();
      document.querySelector(a.getAttribute('href')).scrollIntoView({behavior:'smooth'});
    });
  });
  const btns = document.querySelectorAll('a[download]');
  btns.forEach(b=>{
    b.addEventListener('click', ()=>{
      // ensures download starts from your site
      console.log('Download started:', b.href);
    });
  });
});
