export default function Table({ vouchers = [], user, onEdit, onDelete }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Type</th>
          <th>Narration</th>
          <th>Debit</th>
          <th>Credit</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {vouchers.length === 0 ? (
          <tr>
            <td colSpan="6">No Data Found</td>
          </tr>
        ) : (
          vouchers.map((v) => (
            <tr key={v.id}>
              <td>{v.date}</td>
              <td>{v.type}</td>
              <td>{v.nar}</td>
              <td>{v.totalDR}</td>
              <td>{v.totalCR}</td>

              <td>
                {user?.role === "admin" ? (
                  <>
                    <button onClick={() => onEdit(v.id)}>Edit</button>
                    <button className="danger" onClick={() => onDelete(v.id)}>
                      Delete
                    </button>
                  </>
                ) : (
                  <span style={{ color: "gray" }}>View Only</span>
                )}
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}