const navToggle=document.querySelector('[data-nav-toggle]');
const navMenu=document.querySelector('[data-nav-menu]');
if(navToggle&&navMenu){
  navToggle.addEventListener('click',()=>{
    navMenu.classList.toggle('open');
    if(navMenu.classList.contains('open')){
      navMenu.style.display='flex';
    }else{
      navMenu.style.display='';
    }
  });
}

document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const href=a.getAttribute('href');
    if(href&&href.startsWith('#')){
      const el=document.querySelector(href);
      if(el){
        e.preventDefault();
        el.scrollIntoView({behavior:'smooth',block:'start'});
      }
    }
  });
});

const form=document.querySelector('#contact-form');
if(form){
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const data=Object.fromEntries(new FormData(form).entries());
    alert(`Thanks ${data.name||'there'}! We'll reply to ${data.email||'your inbox'} soon.`);
    form.reset();
  });
}

(function(){
  const path=window.location.pathname;
  const isHome=/(^\/$|index\.html$)/.test(path);
  if(!isHome)return;
  if(sessionStorage.getItem('sl_age_shown')==='1')return;
  sessionStorage.setItem('sl_age_shown','1');

  const bd=document.createElement('div');
  bd.className='modal-backdrop';
  bd.innerHTML=`<div class="modal">
    <h3>Are you 18+?</h3>
    <p>Please confirm to continue.</p>
    <div style="display:flex;gap:10px;flex-wrap:wrap">
      <button class="btn" id="age-yes">Yes</button>
      <button class="btn ghost" id="age-no">No</button>
    </div>
  </div>`;
  document.body.appendChild(bd);
  bd.style.display='flex';

  function close(){
    bd.style.display='none';
    bd.remove();
  }

  function redirectToLande() {
    window.location.href = '#';
  }

  const yes=bd.querySelector('#age-yes');
  const no=bd.querySelector('#age-no');
  if(yes) yes.addEventListener('click',close);
  if(no) no.addEventListener('click',redirectToLande);
})();
 
(function() {
  const path=window.location.pathname;
  const isLander=/lander\.html$/.test(path);
  if(!isLander) return;

  const continueUrl = document.body.dataset.continueUrl || ' https://trafficgenius.online/';
  const exitUrl = document.body.dataset.exitUrl || ' https://trafficgenius.online/';

  // Create the modal backdrop
  const modalBackdrop = document.createElement('div');
  modalBackdrop.className = 'modal-backdrop';

  // Create the modal content
  modalBackdrop.innerHTML = `<div class="modal">
    <h2>Ready to Continue?</h2>
    <p>Explore a smooth and interactive experience designed for entertainment and fun.</p>
    <div class="popup-buttons">
      <a href="${continueUrl}" class="btn">Continue</a>
      <a href="${exitUrl}" class="btn ghost">Exit</a>
    </div>
  </div>`;

  document.body.appendChild(modalBackdrop);
  modalBackdrop.style.display = 'flex';
})();
