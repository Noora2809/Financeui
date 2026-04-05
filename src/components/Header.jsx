const Header = ({ selectedRole, setSelectedRole }) => {
  return (
    <header className="header">
      <div>
        <h1>Finance Dashboard</h1>
        <p>Track your balance, spending, and transactions</p>
      </div>

      <div className="role-box">
        <label htmlFor="role">Role:</label>
        <select
          id="role"
          value={selectedRole}
          onChange={(e) => setSelectedRole(e.target.value)}
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </div>
    </header>
  );
};

export default Header;