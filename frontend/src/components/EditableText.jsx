import React, { useState, useRef, useEffect } from 'react';
import { useEdit } from '../context/EditContext';
import { Pencil } from 'lucide-react';

const EditableText = ({ 
  contentKey, 
  defaultValue, 
  as: Component = 'span',
  className = '',
  multiline = false,
  ...props 
}) => {
  const { isEditMode, getContent, updateContent } = useEdit();
  const [isEditing, setIsEditing] = useState(false);
  const [localValue, setLocalValue] = useState('');
  const inputRef = useRef(null);
  
  const currentValue = getContent(contentKey, defaultValue);

  useEffect(() => {
    setLocalValue(currentValue);
  }, [currentValue]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      // For contentEditable, select all text
      if (inputRef.current.textContent) {
        const range = document.createRange();
        range.selectNodeContents(inputRef.current);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
    }
  }, [isEditing]);

  const handleClick = (e) => {
    if (isEditMode && !isEditing) {
      e.preventDefault();
      e.stopPropagation();
      setIsEditing(true);
    }
  };

  const handleBlur = () => {
    setIsEditing(false);
    if (localValue !== currentValue) {
      updateContent(contentKey, localValue);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !multiline) {
      e.preventDefault();
      inputRef.current?.blur();
    }
    if (e.key === 'Escape') {
      setLocalValue(currentValue);
      setIsEditing(false);
    }
  };

  const handleInput = (e) => {
    setLocalValue(e.target.textContent || e.target.innerText);
  };

  if (!isEditMode) {
    return <Component className={className} {...props}>{currentValue}</Component>;
  }

  return (
    <Component
      ref={inputRef}
      className={`${className} ${isEditMode ? 'editable-text' : ''} ${isEditing ? 'editing' : ''}`}
      contentEditable={isEditing}
      suppressContentEditableWarning
      onClick={handleClick}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      onInput={handleInput}
      style={{
        cursor: isEditMode ? 'pointer' : 'inherit',
        outline: isEditing ? '2px solid #d987ff' : 'none',
        borderRadius: '4px',
        padding: isEditing ? '2px 4px' : '0',
        minWidth: isEditing ? '20px' : 'auto',
        display: 'inline-block',
        position: 'relative',
      }}
      {...props}
    >
      {localValue}
    </Component>
  );
};

export default EditableText;
