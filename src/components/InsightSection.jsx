const InsightsSection = ({ insights }) => {
  return (
    <section>
      <h2 className="section-title">Insights</h2>

      <div className="insights-grid">
        <div className="card insight-card">
          <h3>Highest Spending Category</h3>
          <p>{insights.highestSpendingCategory}</p>
        </div>

        <div className="card insight-card">
          <h3>Monthly Comparison</h3>
          <p>{insights.monthlyComparison}</p>
        </div>

        <div className="card insight-card">
          <h3>Observation</h3>
          <p>{insights.observation}</p>
        </div>
      </div>
    </section>
  );
};

export default InsightsSection;