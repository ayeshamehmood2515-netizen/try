import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const API_URL = process.env.REACT_APP_BACKEND_URL;

const EditContext = createContext();

export const useEdit = () => {
  const context = useContext(EditContext);
  if (!context) {
    throw new Error('useEdit must be used within an EditProvider');
  }
  return context;
};

export const EditProvider = ({ children }) => {
  const [isEditMode, setIsEditMode] = useState(false);
  const [content, setContent] = useState({});
  const [pendingChanges, setPendingChanges] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);

  // Load content from backend on mount
  useEffect(() => {
    const loadContent = async () => {
      try {
        const response = await fetch(`${API_URL}/api/content`);
        if (response.ok) {
          const data = await response.json();
          setContent(data);
        }
      } catch (error) {
        console.log('Using default content');
      }
    };
    loadContent();
  }, []);

  // Get content value (from saved or default)
  const getContent = useCallback((key, defaultValue) => {
    if (pendingChanges[key] !== undefined) {
      return pendingChanges[key];
    }
    if (content[key] !== undefined) {
      return content[key];
    }
    return defaultValue;
  }, [content, pendingChanges]);

  // Update content locally
  const updateContent = useCallback((key, value) => {
    setPendingChanges(prev => ({
      ...prev,
      [key]: value
    }));
  }, []);

  // Save all pending changes
  const saveChanges = useCallback(async () => {
    if (Object.keys(pendingChanges).length === 0) return;
    
    setIsSaving(true);
    try {
      const updates = Object.entries(pendingChanges).map(([key, value]) => ({
        content_key: key,
        content_value: value
      }));

      const response = await fetch(`${API_URL}/api/content/bulk`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });

      if (response.ok) {
        setContent(prev => ({ ...prev, ...pendingChanges }));
        setPendingChanges({});
        setLastSaved(new Date());
      }
    } catch (error) {
      console.error('Failed to save:', error);
    } finally {
      setIsSaving(false);
    }
  }, [pendingChanges]);

  // Discard changes
  const discardChanges = useCallback(() => {
    setPendingChanges({});
  }, []);

  // Toggle edit mode
  const toggleEditMode = useCallback(() => {
    if (isEditMode && Object.keys(pendingChanges).length > 0) {
      // Exiting edit mode with pending changes - prompt to save
      const shouldSave = window.confirm('You have unsaved changes. Save before exiting?');
      if (shouldSave) {
        saveChanges();
      } else {
        discardChanges();
      }
    }
    setIsEditMode(prev => !prev);
  }, [isEditMode, pendingChanges, saveChanges, discardChanges]);

  const hasChanges = Object.keys(pendingChanges).length > 0;

  return (
    <EditContext.Provider value={{
      isEditMode,
      toggleEditMode,
      getContent,
      updateContent,
      saveChanges,
      discardChanges,
      isSaving,
      hasChanges,
      lastSaved
    }}>
      {children}
    </EditContext.Provider>
  );
};
