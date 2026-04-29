import { useState, useEffect } from "react";
import { useVoucher } from "../context/VoucherContext";
import { useNavigate, useParams } from "react-router-dom";
import FormRow from "../components/FormRow";

export default function CreateVoucher() {
  const { addVoucher, updateVoucher, vouchers } = useVoucher();
  const { id } = useParams();
  const nav = useNavigate();

  const existing = vouchers?.find(v => v.id == id);

  const [type, setType] = useState("Payment");
  const [nar, setNar] = useState("On Account");
  const [rows, setRows] = useState([
    { account: "", amt: "", tds: "No", tdsType: "" }
  ]);

  // ✅ Edit Prefill
  useEffect(() => {
    if (existing) {
      setType(existing.type);
      setNar(existing.nar);
      setRows(existing.rows);
    }
  }, [existing]);

  // ✅ Update Row
  const updateRow = (i, field, value) => {
    const newRows = [...rows];
    newRows[i][field] = value;
    setRows(newRows);
  };

  // ✅ Delete Row
  const deleteRow = (i) => {
    setRows(rows.filter((_, idx) => idx !== i));
  };

  // ✅ Total
  const total = rows.reduce((sum, r) => sum + Number(r.amt || 0), 0);

  // ✅ Save
  const save = () => {
    const data = {
      id: existing?.id || Date.now(),
      type,
      nar,
      rows,
      totalDR: type === "Payment" ? total : 0,
      totalCR: type === "Received" ? total : 0,

      // ✅ FIXED DATE LOGIC
      date: existing ? existing.date : new Date().toLocaleDateString(),
      updatedAt: new Date().toLocaleString()
    };

    if (existing) {
      updateVoucher(data);
    } else {
      addVoucher(data);
    }

    nav("/");
  };

  return (
    <div className="container">
      <div className="table-card">

        {/* Header */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px"
        }}>
          <h2>{existing ? "Edit" : "Create"} Voucher</h2>

          <button className="success" onClick={save}>
            Save
          </button>
        </div>

        {/* Top Form */}
        <div style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap"
        }}>
          <div style={{ flex: 1 }}>
            <label>Voucher Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option>Payment</option>
              <option>Received</option>
            </select>
          </div>

          <div style={{ flex: 2 }}>
            <label>Narration</label>
            <input
              value={nar}
              onChange={(e) => setNar(e.target.value)}
            />
          </div>
        </div>

        {/* Table */}
        <div style={{ marginTop: "20px", overflowX: "auto" }}>
          <table>
            <thead>
              <tr>
                <th>Account</th>
                <th>Amount</th>
                <th>TDS</th>
                <th>TDS Type</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {rows.map((row, i) => (
                <FormRow
                  key={i}
                  row={row}
                  index={i}
                  updateRow={updateRow}
                  deleteRow={deleteRow}
                />
              ))}
            </tbody>
          </table>
        </div>

        {/* Add Row */}
        <button
          className="add-btn"
          onClick={() =>
            setRows([
              ...rows,
              { account: "", amt: "", tds: "No", tdsType: "" }
            ])
          }
        >
          + Add Row
        </button>

        {/* Totals */}
        <div className="totals">
          <div className="total-box">
            Total DR: {type === "Payment" ? total : 0}
          </div>

          <div className="total-box">
            Total CR: {type === "Received" ? total : 0}
          </div>
        </div>

      </div>
    </div>
  );
}