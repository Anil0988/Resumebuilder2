import React, { useState } from 'react';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import TemplateSelector from './components/TemplateSelector';
import "./App.css";
import {
  saveResume,
  downloadResumePDF
} from './api';

function App() {
  const [resumeData, setResumeData] = useState({
    fullName: '',
    email: '',
    phone: '',
    summary: '',
    skills: [],
    education: [],
    experience: []
  });

  const [template, setTemplate] = useState('template1');
  const [resumeId, setResumeId] = useState(null);

  const handleSubmit = async () => {
    try {
      const saved = await saveResume(resumeData);
      setResumeId(saved.id);
      alert('Resume saved successfully!');
    } catch (error) {
      alert(error.message);
    }
  };

  const handleDownload = () => {
    if (!resumeId) {
      alert("Please save the resume before downloading.");
      return;
    }
    downloadResumePDF(resumeId);
  };

  return (
    <div className="container">
      <h1>Online Resume Builder</h1>
      <TemplateSelector template={template} setTemplate={setTemplate} />
      <div className="content">
        <ResumeForm resumeData={resumeData} setResumeData={setResumeData} />
        <ResumePreview resumeData={resumeData} template={template} />
      </div>
      <div className="actions">
        <button onClick={handleSubmit}>Save Resume</button>
        <button onClick={handleDownload}>Download PDF</button>
      </div>
    </div>
  );
}

export default App;
