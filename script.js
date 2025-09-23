let nameinput = document.getElementById("name");
let salaryinput = document.getElementById("salary");
let monthsinput = document.getElementById("months");
let calculateBtn = document.getElementById("calculate");
let resultDiv = document.getElementById("result");

function calculatebonus() {
	let name = nameinput.value;
	let salary = Number(salaryinput.value);
	let months = Number(monthsinput.value);

	let years = Math.floor(months / 12);
	let remainingMonths = months % 12;
	let bonusYears = years * 2000;
	if (bonusYears > 10000) {
		bonusYears = 10000;
	}
    let bonusMonths = remainingMonths * 100;
    let totalBonus = bonusYears + bonusMonths;
    let totalPay = salary + totalBonus;

resultDiv.innerHTML = `
    <div class="card mt-3 shadow">
        <div class="card-body">
            <h5 class="card-title">Employee: ${name}</h5>
            <p class="card-text"><strong>Total Bonus:</strong> $${totalBonus}</p>
            <p class="card-text"><strong>Total Pay:</strong> $${totalPay}</p>
        </div>
    </div>
`;
}

calculateBtn.addEventListener("click", calculatebonus);