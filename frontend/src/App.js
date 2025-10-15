import React, { useState, useEffect } from 'react';
import './App.css';
import PersonalInfo from './components/PersonalInfo';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ResumePreview from './components/ResumePreview';
import AISuggestions from './components/AISuggestions';
import Header from './components/Header';
import { FileText, Lightbulb, User, Briefcase, GraduationCap, Code, FolderOpen } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('personal');
  const [resumeData, setResumeData] = useState({
    personal: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      summary: '',
      linkedin: '',
      github: '',
      website: ''
    },
    experience: [],
    education: [],
    skills: [],
    projects: []
  });

  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState([]);
  const [isLoadingSuggestions, setIsLoadingSuggestions] = useState(false);

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: User },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'skills', label: 'Skills', icon: Code },
    { id: 'projects', label: 'Projects', icon: FolderOpen }
  ];

  const updateResumeData = (section, data) => {
    setResumeData(prev => ({
      ...prev,
      [section]: data
    }));
  };

  const getAISuggestions = async () => {
    setIsLoadingSuggestions(true);
    try {
      const response = await fetch('http://localhost:5000/api/ai-suggestions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ resumeData }),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      if (result.success) {
        setAiSuggestions(result.suggestions);
      } else {
        throw new Error(result.error || 'Failed to get suggestions');
      }
    } catch (error) {
      console.error('Error fetching AI suggestions:', error);
      // Show user-friendly error message
      setAiSuggestions([{
        section: "Error",
        suggestion: "Unable to connect to AI service. Please check your internet connection and try again. The backend server might not be running.",
        type: "error"
      }]);
    } finally {
      setIsLoadingSuggestions(false);
    }
  };

  // Load saved data from localStorage on component mount
  useEffect(() => {
    const savedData = localStorage.getItem('resumeData');
    if (savedData) {
      setResumeData(JSON.parse(savedData));
    }
  }, []);

  // Save data to localStorage whenever resumeData changes
  useEffect(() => {
    localStorage.setItem('resumeData', JSON.stringify(resumeData));
  }, [resumeData]);

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'personal':
        return <PersonalInfo data={resumeData.personal} updateData={(data) => updateResumeData('personal', data)} />;
      case 'experience':
        return <Experience data={resumeData.experience} updateData={(data) => updateResumeData('experience', data)} />;
      case 'education':
        return <Education data={resumeData.education} updateData={(data) => updateResumeData('education', data)} />;
      case 'skills':
        return <Skills data={resumeData.skills} updateData={(data) => updateResumeData('skills', data)} />;
      case 'projects':
        return <Projects data={resumeData.projects} updateData={(data) => updateResumeData('projects', data)} />;
      default:
        return <PersonalInfo data={resumeData.personal} updateData={(data) => updateResumeData('personal', data)} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Sidebar - Form */}
          <div className="lg:w-1/2">
            <div className="bg-white rounded-lg shadow-lg">
              {/* Tab Navigation */}
              <div className="border-b border-gray-200">
                <nav className="flex space-x-8 px-6" aria-label="Tabs">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`${
                          activeTab === tab.id
                            ? 'border-blue-500 text-blue-600'
                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                        } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2`}
                      >
                        <Icon className="w-4 h-4" />
                        {tab.label}
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Form Content */}
              <div className="p-6">
                {renderActiveComponent()}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap gap-4">
              <button
                onClick={() => setIsPreviewMode(!isPreviewMode)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <FileText className="w-4 h-4" />
                {isPreviewMode ? 'Edit Resume' : 'Preview Resume'}
              </button>
              
              <button
                onClick={getAISuggestions}
                disabled={isLoadingSuggestions}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
              >
                <Lightbulb className="w-4 h-4" />
                {isLoadingSuggestions ? 'Getting Suggestions...' : 'AI Suggestions'}
              </button>
            </div>
          </div>

          {/* Right Side - Preview and Suggestions */}
          <div className="lg:w-1/2">
            {isPreviewMode ? (
              <ResumePreview data={resumeData} />
            ) : (
              <AISuggestions 
                suggestions={aiSuggestions} 
                isLoading={isLoadingSuggestions}
                onGetSuggestions={getAISuggestions}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
