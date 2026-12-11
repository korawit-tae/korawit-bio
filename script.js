const links=[
  ['◈','AI Career Roadmap','roadmap'],
  ['◉','GitHub','https://github.com/korawit-tae'],
  ['◎','Instagram','https://www.instagram.com/_krwisemipro/'],
  ['f','Facebook','https://www.facebook.com/kr.wichy.chu.leuxn'],
  ['ᒪ','LinkedIn','https://www.linkedin.com/in/korawit-chuluean-757746436'],
  ['▶','YouTube','https://www.youtube.com/@Kayami_Akina'],
  ['◌','Discord · kayami_akina','https://discord.com/users/kayami_akina'],
  ['✉','taaytay99924@gmail.com','mailto:taaytay99924@gmail.com']
];
window.addEventListener('load',()=>document.querySelector('.loader').classList.add('is-hidden'));
const list=document.querySelector('.links');
list.innerHTML=links.map(([icon,label,url])=>`<a class="link" href="${url}"${url.startsWith('http')?' target="_blank" rel="noopener"':''}><span class="icon" data-icon="${icon}" aria-hidden="true"></span>${label}</a>`).join('');
const music=document.querySelector('.music'),toggle=document.querySelector('.music-toggle');
const play=()=>music.play().then(()=>toggle.textContent='ปิดเพลง').catch(()=>{});
const stop=()=>{music.pause();toggle.textContent='เปิดเพลง'};
play();
document.addEventListener('pointerdown',play,{once:true});
toggle.onclick=()=>music.paused?play():stop();