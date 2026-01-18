

console.log("Wallet JS Connected");

const bottomItems = document.querySelectorAll('.bottom-item');

bottomItems.forEach(item => {
    item.addEventListener('click', () => {
        bottomItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');

        
        const text = item.querySelector('span').innerText.toLowerCase();
        if(text === 'home') window.location.href = 'index.html';
        if(text === 'wallet') window.location.href = 'wallet.html';
        if(text === 'account') window.location.href = 'account.html';
        if(text === 'cart') window.location.href = 'cart.html';
    });
});


const addMoneyBtn = document.querySelector('.wallet-actions button:not(.withdraw)');
const withdrawBtn = document.querySelector('.wallet-actions.withdraw');
const balanceDisplay = document.querySelector('.wallet-balance h2');
const txnHistory = document.querySelector('.wallet-history');

function formatCurrency(amount){
    return `₹${amount.toLocaleString()}`;
}


let balance = 5250;


addMoneyBtn.addEventListener('click', () => {
    let amount = parseInt(prompt("Enter amount to add:"));
    if(!isNaN(amount) && amount > 0){
        balance += amount;
        balanceDisplay.innerText = formatCurrency(balance);

        
        const txn = document.createElement('div');
        txn.classList.add('txn', 'credit');
        txn.innerHTML = `<span>Added Money</span><span>+ ${formatCurrency(amount)}</span>`;
        txnHistory.appendChild(txn);
    } else {
        alert("Please enter a valid amount!");
    }
});


withdrawBtn.addEventListener('click', () => {
    let amount = parseInt(prompt("Enter amount to withdraw:"));
    if(!isNaN(amount) && amount > 0){
        if(amount > balance){
            alert("Insufficient balance!");
            return;
        }
        balance -= amount;
        balanceDisplay.innerText = formatCurrency(balance);
        const txn = document.createElement('div');
        txn.classList.add('txn', 'debit');
        txn.innerHTML = `<span>Withdraw Money</span><span>- ${formatCurrency(amount)}</span>`;
        txnHistory.appendChild(txn);
    } else {
        alert("Please enter a valid amount!");
    }
});
