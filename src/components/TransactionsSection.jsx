import { formatCurrency } from "../utils/financeUtils";
import EmptyState from "./EmptySection";

const TransactionsSection = ({
  transactions,
  selectedRole,
  filters,
  setFilters,
  onAddClick,
  onEditClick,
}) => {
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <section>
      <div className="transactions-header">
        <h2 className="section-title">Transactions</h2>

        {selectedRole === "admin" && (
          <button className="btn primary-btn" onClick={onAddClick}>
            + Add Transaction
          </button>
        )}
      </div>

      <div className="filters-grid">
        <input
          type="text"
          name="search"
          placeholder="Search by description or category"
          value={filters.search}
          onChange={handleFilterChange}
        />

        <select name="type" value={filters.type} onChange={handleFilterChange}>
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          name="category"
          value={filters.category}
          onChange={handleFilterChange}
        >
          <option value="all">All Categories</option>
          <option value="Income">Income</option>
          <option value="Food">Food</option>
          <option value="Housing">Housing</option>
          <option value="Utilities">Utilities</option>
          <option value="Shopping">Shopping</option>
          <option value="Transport">Transport</option>
        </select>

        <select name="sortBy" value={filters.sortBy} onChange={handleFilterChange}>
          <option value="latest">Sort: Latest</option>
          <option value="oldest">Sort: Oldest</option>
          <option value="highToLow">Amount: High to Low</option>
          <option value="lowToHigh">Amount: Low to High</option>
        </select>
      </div>

      {transactions.length === 0 ? (
        <EmptyState message="No transactions match the current filters." />
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Type</th>
                {selectedRole === "admin" && <th>Action</th>}
              </tr>
            </thead>
            <tbody>
              {transactions.map((item) => (
                <tr key={item.id}>
                  <td>{item.date}</td>
                  <td>{item.description}</td>
                  <td>{item.category}</td>
                  <td className={item.type === "expense" ? "amount-expense" : "amount-income"}>
                    {item.type === "expense" ? "-" : "+"}
                    {formatCurrency(item.amount)}
                  </td>
                  <td>
                    <span className={`badge ${item.type}`}>{item.type}</span>
                  </td>
                  {selectedRole === "admin" && (
                    <td>
                      <button
                        className="btn small-btn"
                        onClick={() => onEditClick(item)}
                      >
                        Edit
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default TransactionsSection;