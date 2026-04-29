import { createContext, useContext, useState } from "react";

const VoucherContext = createContext();

export const VoucherProvider = ({ children }) => {
  const [vouchers, setVouchers] = useState([]);

  const addVoucher = (data) => {
    setVouchers([...vouchers, { ...data, id: Date.now() }]);
  };

  const updateVoucher = (data) => {
    setVouchers(vouchers.map(v => v.id === data.id ? data : v));
  };

  const deleteVoucher = (id) => {
    setVouchers(vouchers.filter(v => v.id !== id));
  };

  return (
    <VoucherContext.Provider value={{ vouchers, addVoucher, updateVoucher, deleteVoucher }}>
      {children}
    </VoucherContext.Provider>
  );
};

export const useVoucher = () => useContext(VoucherContext);