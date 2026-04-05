import { useEffect, useState } from "react";

const TransactionModal = ({ isOpen, onClose, onSave, editTransaction }) => {
  const [formData, setFormData] = useState({
    date: "",
    description: "",
    amount: "",
    category: "",
    type: "expense",
  });

  useEffect(() => {
    if (editTransaction) {
      setFormData({
        date: editTransaction.date,
        description: editTransaction.description,
        amount: editTransaction.amount,
        category: editTransaction.category,
        type: editTransaction.type,
      });
    } else {
      setFormData({
        date: "",
        description: "",
        amount: "",
        category: "",
        type: "expense",
      });
    }
  }, [editTransaction]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "amount" ? Number(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.date || !formData.description || !formData.amount || !formData.category) {
      alert("Please fill all fields.");
      return;
    }

    onSave(formData);
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>{editTransaction ? "Edit Transaction" : "Add Transaction"}</h2>

        <form onSubmit={handleSubmit} className="modal-form">
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
          />

          <input
            type="text"
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
          />

          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={formData.amount}
            onChange={handleChange}
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
          />

          <select name="type" value={formData.type} onChange={handleChange}>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <div className="modal-actions">
            <button type="button" className="btn secondary-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn primary-btn">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransactionModal;