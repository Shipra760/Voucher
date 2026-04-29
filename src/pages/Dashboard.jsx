import { useVoucher } from "../context/VoucherContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Table from "../components/Table";

export default function Dashboard() {
  const { vouchers = [], deleteVoucher } = useVoucher();
  const { user, logout } = useAuth();
  const nav = useNavigate();

  return (
    <div className="container">
      <div className="table-card">
        <h2>📊 Voucher Dashboard</h2>

        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <button className="primary" onClick={() => nav("/create")}>
            + Create Voucher
          </button>

          <button onClick={logout}>Logout</button>
        </div>

        <Table
          vouchers={vouchers}
          user={user}
          onEdit={(id) => nav(`/edit/${id}`)}
          onDelete={deleteVoucher}
        />
      </div>
    </div>
  );
}