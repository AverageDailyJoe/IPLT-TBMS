import React from 'react';
import { CheckCircle, AlertTriangle, X } from 'lucide-react';

const Modal = ({ isOpen, onClose, type, title, message }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm transition-opacity">
      <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 transform transition-all scale-100 animate-in fade-in zoom-in duration-300">
        
        {/* Tombol Close di pojok */}
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <X size={20} />
        </button>

        <div className="flex flex-col items-center text-center">
          {/* Ikon Dinamis berdasarkan Type */}
          <div className={`p-4 rounded-full mb-4 ${type === 'success' ? 'bg-green-100' : 'bg-red-100'}`}>
            {type === 'success' ? (
              <CheckCircle className="text-green-600" size={40} />
            ) : (
              <AlertTriangle className="text-red-600" size={40} />
            )}
          </div>

          <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
          <p className="text-gray-500 mb-6">{message}</p>

          <button
            onClick={onClose}
            className={`w-full py-3 rounded-xl font-semibold text-white transition-all
              ${type === 'success' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'}
            `}
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;