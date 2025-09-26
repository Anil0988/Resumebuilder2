import React from 'react';

function TemplateSelector({ template, setTemplate }) {
  return (
    <div className="template-selector">
      <label>Choose Template:</label>
      <select value={template} onChange={(e) => setTemplate(e.target.value)}>
        <option value="template1">Simple</option>
        <option value="template2">Modern</option>
      </select>
    </div>
  );
}

export default TemplateSelector;
