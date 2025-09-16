function pay() {
    const amount = document.getElementById('amount').ariaValueMax;
    if (amount) {
        const card = "GE123456789012345678";
        const link = `https://bank.com/pay?receiver=${card}&amount=${amount}`;
        window.location.href = link;
    } else {
        alert('გთხოვთ შეიყვანოთ თანხა')
    }
}