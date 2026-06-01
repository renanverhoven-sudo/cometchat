document.addEventListener('DOMContentLoaded',function(){
  const year = document.getElementById('year');
  if(year) year.textContent = new Date().getFullYear();

  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      const email = form.querySelector('input[name="email"]').value;
      alert('Terima kasih! Kami akan menghubungi: ' + email);
      form.reset();
    });
  }
});
