import { createContext, useContext } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Fail-safe context hook: HMR(Hot Reload) error o missing provider crash bondho kore
const ToastContext = createContext({});
export const useToast = () => useContext(ToastContext) || {};

export function ToastProvider({ children }) {
  const showSuccess = (msg) => toast.success(msg);
  const showError = (msg) => toast.error(msg);
  const showInfo = (msg) => toast.info(msg);
  const showWarning = (msg) => toast.warn(msg);

  return (
    <ToastContext.Provider value={{ showSuccess, showError, showInfo, showWarning, toast }}>
      {children}
      <ToastContainer
        position="bottom-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </ToastContext.Provider>
  );
}
