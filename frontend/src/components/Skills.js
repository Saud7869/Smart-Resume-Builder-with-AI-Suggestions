import React, { useState } from 'react';
import { Code, Plus, X, Tag } from 'lucide-react';

const Skills = ({ data, updateData }) => {
  const [newSkill, setNewSkill] = useState('');
  const [newCategory, setNewCategory] = useState('');

  const addSkill = () => {
    if (newSkill.trim() && newCategory.trim()) {
      const skill = {
        id: Date.now(),
        name: newSkill.trim(),
        category: newCategory.trim()
      };
      updateData([...data, skill]);
      setNewSkill('');
      setNewCategory('');
    }
  };

  const removeSkill = (id) => {
    const updatedSkills = data.filter(skill => skill.id !== id);
    updateData(updatedSkills);
  };

  const getCategories = () => {
    const categories = [...new Set(data.map(skill => skill.category))];
    return categories.sort();
  };

  const getSkillsByCategory = (category) => {
    return data.filter(skill => skill.category === category);
  };

  const commonCategories = [
    'Technical Skills',
    'Programming Languages',
    'Frameworks & Libraries',
    'Tools & Technologies',
    'Soft Skills',
    'Languages',
    'Certifications'
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-6">
        <Code className="w-5 h-5 text-blue-600" />
        <h2 className="text-xl font-semibold text-gray-900">Skills</h2>
      </div>

      {/* Add New Skill */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Add New Skill</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Skill Name
            </label>
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              placeholder="e.g., JavaScript, Project Management"
              onKeyPress={(e) => e.key === 'Enter' && addSkill()}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Category
            </label>
            <div className="flex gap-2">
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              >
                <option value="">Select Category</option>
                {commonCategories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
                <option value="Other">Other</option>
              </select>
              <button
                onClick={addSkill}
                disabled={!newSkill.trim() || !newCategory.trim()}
                className="px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Display */}
      {data.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <Code className="w-12 h-12 mx-auto mb-4 text-gray-300" />
          <p>No skills added yet.</p>
          <p className="text-sm">Add your skills to showcase your expertise.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {getCategories().map(category => (
            <div key={category} className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-gray-800 mb-3 flex items-center">
                <Tag className="w-4 h-4 mr-2 text-blue-600" />
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {getSkillsByCategory(category).map(skill => (
                  <span
                    key={skill.id}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                  >
                    {skill.name}
                    <button
                      onClick={() => removeSkill(skill.id)}
                      className="ml-1 hover:text-blue-600 transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Quick Add Suggestions */}
      <div className="bg-blue-50 p-4 rounded-lg">
        <h3 className="text-sm font-medium text-blue-800 mb-2">Quick Add Common Skills</h3>
        <div className="flex flex-wrap gap-2">
          {[
            'JavaScript', 'Python', 'React', 'Node.js', 'SQL', 'Git',
            'Project Management', 'Communication', 'Leadership', 'Problem Solving'
          ].map(skill => (
            <button
              key={skill}
              onClick={() => {
                setNewSkill(skill);
                setNewCategory(skill === 'JavaScript' || skill === 'Python' || skill === 'SQL' ? 'Programming Languages' :
                              skill === 'React' || skill === 'Node.js' ? 'Frameworks & Libraries' :
                              skill === 'Git' ? 'Tools & Technologies' : 'Soft Skills');
              }}
              className="px-2 py-1 text-xs bg-white text-blue-700 border border-blue-200 rounded hover:bg-blue-100 transition-colors"
            >
              + {skill}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
