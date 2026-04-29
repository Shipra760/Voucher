export default function FormRow({ row, index, updateRow, deleteRow }) {
  return (
    <tr>
      <td>
        <input
          className="table-input"
          value={row.account}
          onChange={(e) => updateRow(index, "account", e.target.value)}
        />
      </td>

      <td>
        <input
          className="table-input"
          value={row.amt}
          onChange={(e) => updateRow(index, "amt", e.target.value)}
        />
      </td>

      <td>
        <select
          className="table-input"
          value={row.tds}
          onChange={(e) => updateRow(index, "tds", e.target.value)}
        >
          <option>No</option>
          <option>Yes</option>
        </select>
      </td>

      <td>
        {row.tds === "Yes" ? (
          <input
            className="table-input"
            value={row.tdsType}
            onChange={(e) => updateRow(index, "tdsType", e.target.value)}
          />
        ) : (
          <span className="na-text">NA</span>
        )}
      </td>

      <td>
        <button className="delete" onClick={() => deleteRow(index)}>
          ✕
        </button>
      </td>
    </tr>
  );
}