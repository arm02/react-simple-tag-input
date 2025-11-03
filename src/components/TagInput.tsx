import React, { useState, KeyboardEvent, ChangeEvent } from 'react';
import './TagInput.css';
import { addTag, removeTag } from '../utils/tagUtils';

export const TagInput: React.FC = () => {
  const [tags, setTags] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState<string>('');

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const updatedTags = addTag(tags, inputValue);
      if (updatedTags.length !== tags.length) {
        setTags(updatedTags);
        setInputValue('');
      }
    }
  };

  const handleRemove = (index: number) => {
    setTags(removeTag(tags, index));
  };

  return (
    <div className="tag-input-container">
      <div className="tag-list">
        {tags.map((tag, index) => (
          <div className="tag-item" key={index}>
            <span>{tag}</span>
            <button className="remove-btn" onClick={() => handleRemove(index)}>
              x
            </button>
          </div>
        ))}
      </div>

      <input
        type="text"
        placeholder="Type and press Enter..."
        value={inputValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        className="tag-input"
      />
    </div>
  );
};

export default TagInput;
