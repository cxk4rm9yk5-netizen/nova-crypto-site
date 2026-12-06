const connectButtons=[document.getElementById('connect-wallet'),document.getElementById('connect-wallet-main')].filter(Boolean);
const disconnectButton=document.getElementById('disconnect-wallet');
const walletStatus=document.getElementById('wallet-status'),walletAddress=document.getElementById('wallet-address');
const walletNetwork=document.getElementById('wallet-network'),solBalance=document.getElementById('sol-balance');
const tableBalance=document.getElementById('sol-table-balance'),sidebarWallet=document.getElementById('sidebar-wallet');
function shortAddress(a){return a?`${a.slice(0,4)}…${a.slice(-4)}`:''}
async function fetchSolBalance(address){
 try{const r=await fetch('https://api.mainnet-beta.solana.com',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'getBalance',params:[address]})});const d=await r.json();const sol=(d.result?.value||0)/1e9;const s=`${sol.toLocaleString(undefined,{maximumFractionDigits:5})} SOL`;if(solBalance)solBalance.textContent=s;if(tableBalance)tableBalance.textContent=s}
 catch(e){if(solBalance)solBalance.textContent='Balance unavailable';if(tableBalance)tableBalance.textContent='Unavailable'}
}
function setConnected(key){
 const a=key.toString();walletStatus.textContent='● Connected';walletStatus.style.color='#6ee7b7';
 walletAddress.innerHTML=`${shortAddress(a)} <small>SOL</small>`;walletNetwork.textContent='Solana mainnet · Public address connected';
 if(sidebarWallet)sidebarWallet.textContent=shortAddress(a);connectButtons.forEach(b=>b.textContent='Wallet connected');
 if(disconnectButton)disconnectButton.disabled=false;fetchSolBalance(a)
}
async function connectWallet(){
 const provider=window.phantom?.solana||window.solana;
 if(!provider||!provider.isPhantom){alert('Phantom wallet was not detected. Install the Phantom browser extension or open this site in a wallet-enabled browser, then try again.');return}
 try{const r=await provider.connect();setConnected(r.publicKey||provider.publicKey);provider.on?.('accountChanged',k=>k?setConnected(k):disconnectWallet())}
 catch(e){if(e?.code!==4001)alert('Wallet connection was not completed. Please try again.')}
}
function disconnectWallet(){
 const provider=window.phantom?.solana||window.solana;try{provider?.disconnect?.()}catch(e){}
 walletStatus.textContent='● Not connected';walletStatus.style.color='';walletAddress.innerHTML='Connect <small>your wallet</small>';
 walletNetwork.textContent='Solana network · wallet connection only';if(solBalance)solBalance.textContent='— SOL';if(tableBalance)tableBalance.textContent='Connect wallet';
 if(sidebarWallet)sidebarWallet.textContent='Not connected';connectButtons.forEach(b=>b.textContent='Connect wallet');if(disconnectButton)disconnectButton.disabled=true
}
connectButtons.forEach(b=>b.addEventListener('click',connectWallet));disconnectButton?.addEventListener('click',disconnectWallet);
