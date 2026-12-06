let balance = 1250;
const balanceEl = document.getElementById('balance');
const walletEl = document.getElementById('wallet-balance');
function updateBalance(){ balanceEl.innerHTML = `${balance.toLocaleString()} <small>NOVA</small>`; walletEl.textContent = `${balance.toLocaleString()} NOVA`; }
function addReward(amount, label){
  balance += amount; updateBalance();
  const row = document.createElement('div'); row.className='activity-row';
  row.innerHTML = `<span class="activity-symbol">✦</span><span><strong>${label}</strong><small>Sample reward</small></span><b>+${amount} NOVA</b>`;
  document.getElementById('activity-list').prepend(row);
}
document.getElementById('claim')?.addEventListener('click',()=>addReward(5,'Sample daily reward'));
document.querySelectorAll('.claim-btn').forEach(btn=>btn.addEventListener('click',()=>{
  if(btn.disabled) return;
  const amount = Number(btn.dataset.reward);
  addReward(amount, btn.closest('.mission').querySelector('h3').textContent);
  btn.textContent='Claimed'; btn.disabled=true;
}));
