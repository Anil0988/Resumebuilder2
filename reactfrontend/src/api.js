import axios from 'axios';

const API_BASE = 'http://localhost:5001/api/resumes';

export const saveResume = async (resumeData) => {
  try {
    const response = await axios.post(API_BASE, resumeData);
    return response.data;
  } catch (error) {
    throw new Error("Failed to save resume");
  }
};

export const getAllResumes = async () => {
  try {
    const response = await axios.get(API_BASE);
    return response.data;
  } catch (error) {
    throw new Error("Failed to fetch resumes");
  }
};

export const getResumeById = async (id) => {
  try {
    const response = await axios.get(`${API_BASE}/${id}`);
    return response.data;
  } catch (error) {
    throw new Error("Resume not found");
  }
};

export const deleteResume = async (id) => {
  try {
    await axios.delete(`${API_BASE}/${id}`);
  } catch (error) {
    throw new Error("Failed to delete resume");
  }
};

export const downloadResumePDF = async (id) => {
  try {
    const response = await axios({
      url: `${API_BASE}/${id}/pdf`,
      method: 'GET',
      responseType: 'blob',
    });

    const blobUrl = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = blobUrl;
    link.setAttribute('download', 'resume.pdf');
    document.body.appendChild(link);
    link.click();
    link.remove();
  } catch (error) {
    throw new Error("Failed to download PDF");
  }
};
