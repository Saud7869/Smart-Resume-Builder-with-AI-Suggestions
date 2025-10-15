import React from 'react';
import { Download, FileText, Mail, Phone, MapPin, Linkedin, Github, Globe, Calendar } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const ResumePreview = ({ data }) => {
  const downloadPDF = async () => {
    const element = document.getElementById('resume-preview');
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      allowTaint: true
    });
    
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 210;
    const pageHeight = 295;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;

    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save(`${data.personal.fullName || 'resume'}.pdf`);
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString + '-01');
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  };

  const formatDateRange = (start, end, current) => {
    const startFormatted = formatDate(start);
    const endFormatted = current ? 'Present' : formatDate(end);
    return `${startFormatted} - ${endFormatted}`;
  };

  return (
    <div className="bg-white rounded-lg shadow-lg">
      <div className="flex justify-between items-center p-4 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <FileText className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-semibold text-gray-900">Resume Preview</h2>
        </div>
        <button
          onClick={downloadPDF}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          <Download className="w-4 h-4" />
          <span>Download PDF</span>
        </button>
      </div>

      <div className="p-6">
        <div id="resume-preview" className="bg-white border border-gray-300 p-8 max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {data.personal.fullName || 'Your Name'}
            </h1>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600 mb-4">
              {data.personal.email && (
                <div className="flex items-center gap-1">
                  <Mail className="w-4 h-4" />
                  <span>{data.personal.email}</span>
                </div>
              )}
              {data.personal.phone && (
                <div className="flex items-center gap-1">
                  <Phone className="w-4 h-4" />
                  <span>{data.personal.phone}</span>
                </div>
              )}
              {data.personal.location && (
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>{data.personal.location}</span>
                </div>
              )}
            </div>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              {data.personal.linkedin && (
                <a href={data.personal.linkedin} className="flex items-center gap-1 text-blue-600 hover:text-blue-800">
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              )}
              {data.personal.github && (
                <a href={data.personal.github} className="flex items-center gap-1 text-blue-600 hover:text-blue-800">
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              )}
              {data.personal.website && (
                <a href={data.personal.website} className="flex items-center gap-1 text-blue-600 hover:text-blue-800">
                  <Globe className="w-4 h-4" />
                  <span>Website</span>
                </a>
              )}
            </div>
          </div>

          {/* Professional Summary */}
          {data.personal.summary && (
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-3 border-b border-gray-300 pb-1">
                Professional Summary
              </h2>
              <p className="text-gray-700 leading-relaxed">{data.personal.summary}</p>
            </div>
          )}

          {/* Experience */}
          {data.experience && data.experience.length > 0 && (
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-3 border-b border-gray-300 pb-1">
                Work Experience
              </h2>
              <div className="space-y-4">
                {data.experience.map((exp, index) => (
                  <div key={index} className="border-l-2 border-blue-200 pl-4">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-lg font-semibold text-gray-900">{exp.position}</h3>
                      <span className="text-sm text-gray-600 flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                      </span>
                    </div>
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-base font-medium text-blue-600">{exp.company}</h4>
                      {exp.location && (
                        <span className="text-sm text-gray-600">{exp.location}</span>
                      )}
                    </div>
                    {exp.description && (
                      <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">
                        {exp.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {data.education && data.education.length > 0 && (
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-3 border-b border-gray-300 pb-1">
                Education
              </h2>
              <div className="space-y-4">
                {data.education.map((edu, index) => (
                  <div key={index} className="border-l-2 border-green-200 pl-4">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-lg font-semibold text-gray-900">{edu.degree}</h3>
                      <span className="text-sm text-gray-600 flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {formatDateRange(edu.startDate, edu.endDate, edu.current)}
                      </span>
                    </div>
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-base font-medium text-green-600">{edu.institution}</h4>
                      {edu.location && (
                        <span className="text-sm text-gray-600">{edu.location}</span>
                      )}
                    </div>
                    {edu.field && (
                      <p className="text-sm text-gray-700 mb-1">{edu.field}</p>
                    )}
                    {edu.gpa && (
                      <p className="text-sm text-gray-600">GPA: {edu.gpa}</p>
                    )}
                    {edu.description && (
                      <p className="text-gray-700 text-sm leading-relaxed mt-2">
                        {edu.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills */}
          {data.skills && data.skills.length > 0 && (
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-3 border-b border-gray-300 pb-1">
                Skills
              </h2>
              <div className="space-y-3">
                {[...new Set(data.skills.map(skill => skill.category))].map(category => (
                  <div key={category}>
                    <h3 className="text-sm font-semibold text-gray-800 mb-2">{category}</h3>
                    <div className="flex flex-wrap gap-2">
                      {data.skills
                        .filter(skill => skill.category === category)
                        .map((skill, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-gray-100 text-gray-800 text-sm rounded-full"
                          >
                            {skill.name}
                          </span>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {data.projects && data.projects.length > 0 && (
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-3 border-b border-gray-300 pb-1">
                Projects
              </h2>
              <div className="space-y-4">
                {data.projects.map((project, index) => (
                  <div key={index} className="border-l-2 border-purple-200 pl-4">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
                      <span className="text-sm text-gray-600 flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {formatDateRange(project.startDate, project.endDate, project.current)}
                      </span>
                    </div>
                    {project.description && (
                      <p className="text-gray-700 text-sm leading-relaxed mb-2">
                        {project.description}
                      </p>
                    )}
                    {project.technologies && project.technologies.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-2">
                        {project.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                    {(project.githubUrl || project.liveUrl) && (
                      <div className="flex gap-4 text-sm">
                        {project.githubUrl && (
                          <a href={project.githubUrl} className="text-blue-600 hover:text-blue-800 flex items-center gap-1">
                            <Github className="w-4 h-4" />
                            <span>GitHub</span>
                          </a>
                        )}
                        {project.liveUrl && (
                          <a href={project.liveUrl} className="text-blue-600 hover:text-blue-800 flex items-center gap-1">
                            <Globe className="w-4 h-4" />
                            <span>Live Demo</span>
                          </a>
                        )}
                      </div>
                    )}
                    {project.achievements && (
                      <p className="text-gray-600 text-sm mt-2 italic">
                        {project.achievements}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResumePreview;
