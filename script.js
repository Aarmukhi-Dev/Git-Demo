document.addEventListener('DOMContentLoaded', ()=>{
  const body = document.body;
  const btn = document.getElementById('theme-toggle');
  const saved = localStorage.getItem('theme');
  if(saved === 'dark') body.classList.add('dark');
  updateToggle();

  btn.addEventListener('click', ()=>{
    body.classList.toggle('dark');
    localStorage.setItem('theme', body.classList.contains('dark')? 'dark' : 'light');
    updateToggle();
  });

  function updateToggle(){
    btn.textContent = body.classList.contains('dark') ? '☀️' : '🌙';
  }

  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const fd = new FormData(form);
    const name = fd.get('name').trim();
    const email = fd.get('email').trim();
    const message = fd.get('message').trim();
    if(!name || !email || !message){
      status.textContent = 'Please fill out all fields.';
      status.style.color = 'crimson';
      return;
    }
    status.style.color = 'green';
    status.textContent = 'Thanks — your message was sent (demo).';
    form.reset();
    setTimeout(()=> status.textContent = '', 4000);
  });
});
