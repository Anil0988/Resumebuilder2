import React from 'react';

function ResumeForm({ resumeData, setResumeData }) {
  const handleChange = (e) => {
    setResumeData({ ...resumeData, [e.target.name]: e.target.value });
  };

  const handleListChange = (e, field) => {
    setResumeData({ ...resumeData, [field]: e.target.value.split('\n') });
  };

  return (
    <div className="form">
      <input name="fullName" placeholder="Full Name" value={resumeData.fullName} onChange={handleChange} />
      <input name="email" placeholder="Email" value={resumeData.email} onChange={handleChange} />
      <input name="phone" placeholder="Phone" value={resumeData.phone} onChange={handleChange} />
      <textarea name="summary" placeholder="Summary" value={resumeData.summary} onChange={handleChange} />
      <textarea placeholder="Skills (one per line)" onChange={(e) => handleListChange(e, 'skills')} />
      <textarea placeholder="Education (one per line)" onChange={(e) => handleListChange(e, 'education')} />
      <textarea placeholder="Experience (one per line)" onChange={(e) => handleListChange(e, 'experience')} />
    </div>
  );
}

export default ResumeForm;
