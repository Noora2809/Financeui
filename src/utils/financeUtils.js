export const formatCurrency = (value) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
};

export const calculateSummary = (transactions) => {
  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const expenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const balance = income - expenses;

  return { income, expenses, balance };
};

export const getCategoryData = (transactions) => {
  const expenses = transactions.filter((item) => item.type === "expense");
  const categoryMap = {};

  expenses.forEach((item) => {
    categoryMap[item.category] = (categoryMap[item.category] || 0) + Number(item.amount);
  });

  return Object.entries(categoryMap).map(([name, value]) => ({
    name,
    value,
  }));
};

export const getMonthlyTrendData = (transactions) => {
  const monthMap = {};

  transactions.forEach((item) => {
    const month = new Date(item.date).toLocaleString("en-US", {
      month: "short",
    });

    if (!monthMap[month]) {
      monthMap[month] = { month, income: 0, expenses: 0 };
    }

    if (item.type === "income") {
      monthMap[month].income += Number(item.amount);
    } else {
      monthMap[month].expenses += Number(item.amount);
    }
  });

  return Object.values(monthMap).map((item) => ({
    ...item,
    balance: item.income - item.expenses,
  }));
};

export const getInsights = (transactions) => {
  const categoryData = getCategoryData(transactions);

  let highestSpendingCategory = "N/A";
  if (categoryData.length > 0) {
    highestSpendingCategory = categoryData.reduce((max, item) =>
      item.value > max.value ? item : max
    ).name;
  }

  const monthlyData = getMonthlyTrendData(transactions);
  let monthlyComparison = "Not enough data";

  if (monthlyData.length >= 2) {
    const lastMonth = monthlyData[monthlyData.length - 1];
    const previousMonth = monthlyData[monthlyData.length - 2];

    if (lastMonth.expenses > previousMonth.expenses) {
      monthlyComparison = `Expenses increased by ${lastMonth.expenses - previousMonth.expenses}`;
    } else if (lastMonth.expenses < previousMonth.expenses) {
      monthlyComparison = `Expenses decreased by ${previousMonth.expenses - lastMonth.expenses}`;
    } else {
      monthlyComparison = "Expenses stayed the same";
    }
  }

  const totalIncome = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const totalExpenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const observation =
    totalIncome > totalExpenses
      ? "Income is higher than expenses."
      : "Expenses are higher than income.";

  return {
    highestSpendingCategory,
    monthlyComparison,
    observation,
  };
};