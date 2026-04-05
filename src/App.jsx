import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import ChartsSection from "./components/ChartsSection";
import InsightSection from "./components/InsightSection";
import TransactionsSection from "./components/TransactionsSection";
import TransactionModal from "./components/TransactionModal";
import { initialTransactions } from "./data/mockData";
import {
  calculateSummary,
  getCategoryData,
  getInsights,
  getMonthlyTrendData,
} from "./utils/financeUtils";

const App = () => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("finance-transactions");
    return saved ? JSON.parse(saved) : initialTransactions;
  });

  const [selectedRole, setSelectedRole] = useState("viewer");

  const [filters, setFilters] = useState({
    search: "",
    type: "all",
    category: "all",
    sortBy: "latest",
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editTransaction, setEditTransaction] = useState(null);

  useEffect(() => {
    localStorage.setItem("finance-transactions", JSON.stringify(transactions));
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    let data = [...transactions];

    if (filters.search.trim()) {
      const query = filters.search.toLowerCase();
      data = data.filter(
        (item) =>
          item.description.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query)
      );
    }

    if (filters.type !== "all") {
      data = data.filter((item) => item.type === filters.type);
    }

    if (filters.category !== "all") {
      data = data.filter((item) => item.category === filters.category);
    }

    if (filters.sortBy === "latest") {
      data.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (filters.sortBy === "oldest") {
      data.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (filters.sortBy === "highToLow") {
      data.sort((a, b) => b.amount - a.amount);
    } else if (filters.sortBy === "lowToHigh") {
      data.sort((a, b) => a.amount - b.amount);
    }

    return data;
  }, [transactions, filters]);

  const summary = useMemo(() => calculateSummary(transactions), [transactions]);
  const categoryData = useMemo(() => getCategoryData(transactions), [transactions]);
  const monthlyData = useMemo(() => getMonthlyTrendData(transactions), [transactions]);
  const insights = useMemo(() => getInsights(transactions), [transactions]);

  const handleAddClick = () => {
    setEditTransaction(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (transaction) => {
    setEditTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleSaveTransaction = (formData) => {
    if (editTransaction) {
      setTransactions((prev) =>
        prev.map((item) =>
          item.id === editTransaction.id ? { ...item, ...formData } : item
        )
      );
    } else {
      const newTransaction = {
        id: Date.now(),
        ...formData,
      };
      setTransactions((prev) => [...prev, newTransaction]);
    }

    setIsModalOpen(false);
    setEditTransaction(null);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditTransaction(null);
  };

  return (
    <div className="app">
      <Header selectedRole={selectedRole} setSelectedRole={setSelectedRole} />

      <main className="container">
        <SummaryCards summary={summary} />
        <ChartsSection monthlyData={monthlyData} categoryData={categoryData} />
        <InsightSection insights={insights} />

        <TransactionsSection
          transactions={filteredTransactions}
          selectedRole={selectedRole}
          filters={filters}
          setFilters={setFilters}
          onAddClick={handleAddClick}
          onEditClick={handleEditClick}
        />
      </main>

      <TransactionModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveTransaction}
        editTransaction={editTransaction}
      />
    </div>
  );
};

export default App;