import React from 'react';

function ResumePreview({ resumeData, template }) {
  const { fullName, email, phone, summary, skills, education, experience } = resumeData;

  return (
    <div className={`preview ${template}`}>
      <h2>{fullName}</h2>
      <p>{email} | {phone}</p>
      <h3>Summary</h3>
      <p>{summary}</p>
      <h3>Skills</h3>
      <ul>{skills.map((s, i) => <li key={i}>{s}</li>)}</ul>
      <h3>Education</h3>
      <ul>{education.map((e, i) => <li key={i}>{e}</li>)}</ul>
      <h3>Experience</h3>
      <ul>{experience.map((ex, i) => <li key={i}>{ex}</li>)}</ul>
    </div>
  );
}

export default ResumePreview;
