import React from 'react';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export function ToastContainer() {
  const { state, dispatch } = useStore();

  return (
    <div className="fixed top-4 right-4 z-[200] flex flex-col gap-3 pointer-events-none">
      {state.toasts.map((toast) => (
        <div
          key={toast.id}
          className="toast-enter pointer-events-auto flex items-center gap-3 px-4 py-3 bg-noir-950 dark:bg-white text-white dark:text-noir-950 shadow-luxury min-w-[260px] max-w-xs"
        >
          {toast.type === 'success' && <CheckCircle size={16} className="text-gold-500 flex-shrink-0" />}
          {toast.type === 'error' && <XCircle size={16} className="text-red-400 flex-shrink-0" />}
          {toast.type === 'info' && <Info size={16} className="text-blue-400 flex-shrink-0" />}
          <span className="font-dm text-sm flex-1">{toast.message}</span>
          <button
            onClick={() => dispatch({ type: 'REMOVE_TOAST', payload: toast.id })}
            className="flex-shrink-0 opacity-60 hover:opacity-100 transition-opacity"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
