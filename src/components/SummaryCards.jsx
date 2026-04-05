import { formatCurrency } from "../utils/financeUtils";

const SummaryCards = ({ summary }) => {
  const cards = [
    { title: "Total Balance", value: summary.balance },
    { title: "Total Income", value: summary.income },
    { title: "Total Expenses", value: summary.expenses },
  ];

  return (
    <section className="summary-grid">
      {cards.map((card) => (
        <div className="card summary-card" key={card.title}>
          <h3>{card.title}</h3>
          <p>{formatCurrency(card.value)}</p>
        </div>
      ))}
    </section>
  );
};

export default SummaryCards;