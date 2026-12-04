// 作品內頁共用互動

// 捲過刊頭後，導覽列換成實心背景，避免壓在文字上
const header = document.querySelector('header');
const hero = document.querySelector('.hero');
const onScroll = () => header.classList.toggle('solid', scrollY > hero.offsetHeight - header.offsetHeight);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// 區塊捲進畫面時淡入
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// 橫向滑動輪播：左右箭頭＋圓點，手機直接用手指滑
document.querySelectorAll('.slider').forEach(slider => {
  const track = slider.querySelector('.slides');
  const items = [...track.children];
  const dots = slider.querySelector('.s-dots');
  const prev = slider.querySelector('.s-prev'), next = slider.querySelector('.s-next');
  items.forEach((_, i) => { const d = document.createElement('i'); d.onclick = () => go(i); dots.appendChild(d); });
  const cur = () => Math.round(track.scrollLeft / track.clientWidth);
  const go = i => track.scrollTo({ left: i * track.clientWidth });
  const update = () => {
    const i = cur();
    [...dots.children].forEach((d, k) => d.classList.toggle('on', k === i));
    prev.disabled = i === 0; next.disabled = i === items.length - 1;
  };
  prev.onclick = () => go(cur() - 1);
  next.onclick = () => go(cur() + 1);
  track.addEventListener('scroll', update, { passive: true });
  update();
});

// 直式小影片：進入畫面才載入並播放，離開就暫停（省流量）
const vio = new IntersectionObserver(entries => {
  entries.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
  });
}, { threshold: 0.25 });
document.querySelectorAll('.clips video').forEach(v => vio.observe(v));
