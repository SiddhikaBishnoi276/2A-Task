async function convertCurrency() {
    const amount = document.getElementById('amount').value;
    const from = document.getElementById('fromCurrency').value;
    const to = document.getElementById('toCurrency').value;
    
    if (!amount) return;
    
    try {
        const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
        const data = await response.json();
        const rate = data.rates[to];
        const result = (amount * rate).toFixed(2);
        
        document.getElementById('result').innerHTML = 
            `${amount} ${from} = ${result} ${to}`;
    } catch (error) {
        document.getElementById('result').innerHTML = 'Error fetching rates';
    }
}
