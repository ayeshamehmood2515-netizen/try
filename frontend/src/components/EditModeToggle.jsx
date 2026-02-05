import React, { useState } from 'react';
import { useEdit } from '../context/EditContext';
import { Pencil, Save, X, Check, Loader2 } from 'lucide-react';

const EditModeToggle = () => {
  const { 
    isEditMode, 
    toggleEditMode, 
    saveChanges, 
    discardChanges, 
    isSaving, 
    hasChanges 
  } = useEdit();
  
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Simple password protection - change this password
  const EDIT_PASSWORD = 'ayesha2025';

  const handleToggleClick = () => {
    if (!isEditMode) {
      setShowPassword(true);
    } else {
      toggleEditMode();
    }
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (password === EDIT_PASSWORD) {
      setShowPassword(false);
      setPassword('');
      setError('');
      toggleEditMode();
    } else {
      setError('Incorrect password');
    }
  };

  const handleSave = async () => {
    await saveChanges();
  };

  const handleDiscard = () => {
    if (window.confirm('Discard all unsaved changes?')) {
      discardChanges();
    }
  };

  // Password modal
  if (showPassword) {
    return (
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9999] flex items-center justify-center">
        <div className="bg-[#1a1a1a] border border-purple-500/30 rounded-2xl p-8 max-w-sm w-full mx-4">
          <h3 className="text-xl font-bold text-white mb-4">Enter Edit Password</h3>
          <form onSubmit={handlePasswordSubmit}>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full px-4 py-3 bg-black/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 mb-4"
              autoFocus
            />
            {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowPassword(false);
                  setPassword('');
                  setError('');
                }}
                className="flex-1 px-4 py-3 bg-gray-700 text-white rounded-xl hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/30 transition-all"
              >
                Enter
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3">
      {/* Edit mode controls */}
      {isEditMode && (
        <div className="flex gap-2 animate-fade-in">
          {hasChanges && (
            <>
              <button
                onClick={handleDiscard}
                className="p-3 bg-red-500/20 border border-red-500/50 text-red-400 rounded-full hover:bg-red-500/30 transition-all shadow-lg"
                title="Discard changes"
              >
                <X className="w-5 h-5" />
              </button>
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="p-3 bg-green-500/20 border border-green-500/50 text-green-400 rounded-full hover:bg-green-500/30 transition-all shadow-lg disabled:opacity-50"
                title="Save changes"
              >
                {isSaving ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Save className="w-5 h-5" />
                )}
              </button>
            </>
          )}
        </div>
      )}

      {/* Main toggle button */}
      <button
        onClick={handleToggleClick}
        className={`p-4 rounded-full shadow-2xl transition-all duration-300 ${
          isEditMode 
            ? 'bg-purple-500 text-white hover:bg-purple-600 ring-4 ring-purple-500/30' 
            : 'bg-[#1a1a1a] border border-purple-500/30 text-purple-400 hover:border-purple-500 hover:text-purple-300'
        }`}
        title={isEditMode ? 'Exit edit mode' : 'Enter edit mode'}
      >
        {isEditMode ? <Check className="w-6 h-6" /> : <Pencil className="w-6 h-6" />}
      </button>

      {/* Status indicator */}
      {isEditMode && (
        <div className="absolute -top-2 -right-2">
          <span className={`flex h-4 w-4 ${hasChanges ? 'animate-pulse' : ''}`}>
            <span className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${hasChanges ? 'bg-yellow-400 animate-ping' : 'bg-green-400'}`}></span>
            <span className={`relative inline-flex rounded-full h-4 w-4 ${hasChanges ? 'bg-yellow-500' : 'bg-green-500'}`}></span>
          </span>
        </div>
      )}
    </div>
  );
};

export default EditModeToggle;
