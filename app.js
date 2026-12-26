const grid=document.getElementById('coupon-grid');
const searchInput=document.getElementById('search');
const empty=document.getElementById('empty-state');
const count=document.getElementById('result-count');
const toast=document.getElementById('toast');
let activePlatform='all';
const names={shopee:'Shopee',lazada:'Lazada',tiktok:'TikTok Shop'};
function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function render(){
  const q=searchInput.value.trim().toLocaleLowerCase('vi');
  const now=new Date(); now.setHours(0,0,0,0);
  const visible=coupons.filter(c=>{
    const matchesPlatform=activePlatform==='all'||c.platform===activePlatform;
    const haystack=[c.discount,c.title,c.description,c.code,names[c.platform]].join(' ').toLocaleLowerCase('vi');
    const matchesSearch=haystack.includes(q);
    const notExpired=!c.expires||new Date(c.expires+'T23:59:59')>=now;
    return matchesPlatform&&matchesSearch&&notExpired;
  });
  count.textContent=`${visible.length} ưu đãi đang hiển thị`;
  empty.hidden=visible.length!==0;
  grid.innerHTML=visible.map(c=>`<article class="coupon-card">
    <div class="card-top"><span class="platform ${escapeHtml(c.platform)}">${escapeHtml(names[c.platform]||'Ưu đãi')}</span><span class="status">Có thể áp dụng</span></div>
    <div class="discount">${escapeHtml(c.discount)}</div><h3>${escapeHtml(c.title)}</h3>
    <p class="description">${escapeHtml(c.description)}</p>
    ${c.code ? `<div class="code-row"><span class="code">${escapeHtml(c.code)}</span><button class="copy-btn" data-copy="${escapeHtml(c.code)}">Sao chép</button></div>` : ''}
    <a class="claim-btn" href="${escapeHtml(c.affiliateUrl)}" target="_blank" rel="nofollow sponsored noopener">Xem ưu đãi →</a>
    <div class="expiry">Ngày hết hạn khai báo: ${escapeHtml(c.expires||'Kiểm tra trên sàn')}</div>
  </article>`).join('');
}
let toastTimer;
function showToast(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),1900);}
grid.addEventListener('click',async e=>{const button=e.target.closest('[data-copy]');if(!button)return;const code=button.dataset.copy;try{await navigator.clipboard.writeText(code);showToast('Đã sao chép mã: '+code);}catch{showToast('Không sao chép được. Hãy chọn và sao chép mã thủ công.');}});
searchInput.addEventListener('input',render);
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));button.classList.add('active');activePlatform=button.dataset.platform;render();}));
document.getElementById('year').textContent=new Date().getFullYear();
render();
