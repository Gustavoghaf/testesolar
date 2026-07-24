(function () {
  const currency = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  });

  function updateIcons() {
    if (window.lucide) {
      window.lucide.createIcons({
        attrs: {
          width: 18,
          height: 18,
          "stroke-width": 2
        }
      });
    }
  }

  function setupSimulator() {
    const form = document.querySelector("#solarSimulator");
    if (!form) return;

    const input = form.querySelector("#billValue");
    const monthly = form.querySelector("#monthlyResult");
    const annual = form.querySelector("#annualResult");
    const longTerm = form.querySelector("#longResult");

    function render(value) {
      const bill = Number(value);
      const safeBill = Number.isFinite(bill) && bill > 0 ? bill : 0;
      const monthlyValue = safeBill * 0.8;
      const annualValue = monthlyValue * 12;
      const twentyFiveYears = annualValue * 25;

      monthly.textContent = currency.format(monthlyValue);
      annual.textContent = currency.format(annualValue);
      longTerm.textContent = currency.format(twentyFiveYears);
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      render(input.value);
    });

    input.addEventListener("input", () => render(input.value));
    render(input.value || 350);
  }

  document.addEventListener("DOMContentLoaded", () => {
    setupSimulator();
    updateIcons();
  });
})();
