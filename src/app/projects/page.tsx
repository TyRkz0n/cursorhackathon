'use client';

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

// Connection type from connect page
type Connection = {
  _id?: string;
  name: string;
  linkedin: string;
  description?: string;
};

// Empty projects array - projects will be added via the form
let allProjects: Project[] = [];

type Project = {
  id: number;
  teamName: string;
  description: string;
  fullDescription: string;
  event: string;
  eventDate: string;
  status: string;
  technologies: string[];
  members: {
    name: string;
    linkedin: string;
    description: string;
  }[];
  githubUrl: string;
  demoUrl: string;
  imageUrl: string;
};

function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);
  
  const statusColors = {
    active: "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200",
    completed: "bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200",
    submitted: "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300"
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">{project.teamName}</h3>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[project.status as keyof typeof statusColors]}`}>
            {project.status === 'active' ? 'In Progress' : project.status === 'completed' ? 'Completed' : 'Submitted'}
          </span>
        </div>

        <div className="text-sm text-gray-600 dark:text-gray-400 mb-3">
          <span className="font-medium">{project.event}</span> • {new Date(project.eventDate).toLocaleDateString()}
        </div>

        <p className="text-gray-700 dark:text-gray-300 mb-4">
          {expanded ? project.fullDescription : project.description}
          <button 
            onClick={() => setExpanded(!expanded)}
            className="text-blue-600 hover:text-blue-800 ml-2 text-sm font-medium"
          >
            {expanded ? 'Show less' : 'Read more'}
          </button>
        </p>

        <div className="mb-4">
          <h4 className="font-medium text-gray-900 dark:text-white mb-2">Technologies</h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded text-xs"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <h4 className="font-medium text-gray-900 dark:text-white mb-2">Team Members ({project.members.length})</h4>
          <div className="space-y-2">
            {project.members.map((member, index) => (
              <div key={index} className="flex items-start gap-3 p-2 bg-gray-50 dark:bg-gray-700 rounded">
                <div className="flex-1">
                  <div className="font-medium text-sm">{member.name}</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">{member.description}</div>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 text-xs"
                  >
                    LinkedIn Profile
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-2 flex-wrap">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn bg-gray-800 hover:bg-gray-900 text-white text-sm"
            >
              View Code
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn bg-blue-600 hover:bg-blue-700 text-white text-sm"
            >
              Live Demo
            </a>
          )}
          <button className="btn bg-green-600 hover:bg-green-700 text-white text-sm">
            Contact Team
          </button>
        </div>
      </div>
    </div>
  );
}

function AddProjectModal({ isOpen, onClose, onAdd }: { 
  isOpen: boolean; 
  onClose: () => void; 
  onAdd: (project: any) => void; 
}) {
  const [formData, setFormData] = useState({
    teamName: '',
    description: '',
    fullDescription: '',
    event: '',
    eventDate: '',
    status: 'active',
    technologies: '',
    githubUrl: '',
    demoUrl: '',
    members: [{ name: '', linkedin: '', description: '' }]
  });

  const [connections, setConnections] = useState<Connection[]>([]);
  const [loadingConnections, setLoadingConnections] = useState(false);

  // Fetch connections when modal opens
  useEffect(() => {
    if (isOpen) {
      fetchConnections();
    }
  }, [isOpen]);

  async function fetchConnections() {
    setLoadingConnections(true);
    try {
      const res = await fetch("/api/connections");
      const data = await res.json();
      if (Array.isArray(data)) {
        setConnections(data);
      } else {
        setConnections([]);
      }
    } catch (error) {
      console.error('Failed to fetch connections:', error);
      setConnections([]);
    }
    setLoadingConnections(false);
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleMemberChange = (index: number, field: string, value: string) => {
    const newMembers = [...formData.members];
    newMembers[index] = { ...newMembers[index], [field]: value };
    setFormData({ ...formData, members: newMembers });
  };

  const addMember = () => {
    setFormData({
      ...formData,
      members: [...formData.members, { name: '', linkedin: '', description: '' }]
    });
  };

  const addMemberFromConnections = (connection: Connection) => {
    // Check if member is already added
    const memberExists = formData.members.some(
      member => member.name === connection.name || member.linkedin === connection.linkedin
    );
    
    if (memberExists) {
      alert('This person is already added to the team!');
      return;
    }

    setFormData({
      ...formData,
      members: [...formData.members, {
        name: connection.name,
        linkedin: connection.linkedin,
        description: connection.description || ''
      }]
    });
  };

  const removeMember = (index: number) => {
    if (formData.members.length > 1) {
      const newMembers = formData.members.filter((_, i) => i !== index);
      setFormData({ ...formData, members: newMembers });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newProject = {
      id: Date.now(),
      teamName: formData.teamName,
      description: formData.description,
      fullDescription: formData.fullDescription || formData.description,
      event: formData.event,
      eventDate: formData.eventDate,
      status: formData.status,
      technologies: formData.technologies.split(',').map(tech => tech.trim()),
      members: formData.members.filter(member => member.name.trim() !== ''),
      githubUrl: formData.githubUrl,
      demoUrl: formData.demoUrl,
      imageUrl: "/project-placeholder.jpg"
    };

    onAdd(newProject);
    setFormData({
      teamName: '',
      description: '',
      fullDescription: '',
      event: '',
      eventDate: '',
      status: 'active',
      technologies: '',
      githubUrl: '',
      demoUrl: '',
      members: [{ name: '', linkedin: '', description: '' }]
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Add New Project</h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Team Name *
              </label>
              <input
                type="text"
                name="teamName"
                value={formData.teamName}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Short Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Full Description
              </label>
              <textarea
                name="fullDescription"
                value={formData.fullDescription}
                onChange={handleInputChange}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                placeholder="Optional detailed description"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Event *
                </label>
                <input
                  type="text"
                  name="event"
                  value={formData.event}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Event Date *
                </label>
                <input
                  type="date"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              >
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <option value="submitted">Submitted</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Technologies (comma-separated)
              </label>
              <input
                type="text"
                name="technologies"
                value={formData.technologies}
                onChange={handleInputChange}
                placeholder="React, TypeScript, Node.js"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  GitHub URL
                </label>
                <input
                  type="url"
                  name="githubUrl"
                  value={formData.githubUrl}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Demo URL
                </label>
                <input
                  type="url"
                  name="demoUrl"
                  value={formData.demoUrl}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Team Members
              </label>
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                Add team members manually or select from people who have connected via the{' '}
                <Link href="/connect" className="text-blue-600 hover:underline">connect page</Link>
              </div>
              {formData.members.map((member, index) => (
                <div key={index} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4 mb-3">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-medium">Member {index + 1}</h4>
                    {formData.members.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeMember(index)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <div className="space-y-2">
                    <input
                      type="text"
                      placeholder="Name"
                      value={member.name}
                      onChange={(e) => handleMemberChange(index, 'name', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                    />
                    <input
                      type="url"
                      placeholder="LinkedIn URL"
                      value={member.linkedin}
                      onChange={(e) => handleMemberChange(index, 'linkedin', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Description/Role"
                      value={member.description}
                      onChange={(e) => handleMemberChange(index, 'description', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
                    />
                  </div>
                </div>
              ))}
              <div className="flex gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={addMember}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  + Add Team Member Manually
                </button>
                
                {connections.length > 0 && (
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Or select from connected people ({connections.length} available):
                    </label>
                    {loadingConnections ? (
                      <div className="text-sm text-gray-500">Loading connections...</div>
                    ) : (
                      <div className="max-h-32 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded p-2 bg-gray-50 dark:bg-gray-700">
                        {connections.map((connection) => (
                          <div
                            key={connection._id || connection.name}
                            className="flex items-center justify-between p-2 hover:bg-gray-100 dark:hover:bg-gray-600 rounded text-sm"
                          >
                            <div>
                              <div className="font-medium">{connection.name}</div>
                              <div className="text-xs text-gray-600 dark:text-gray-400">
                                {connection.description || 'No description'}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => addMemberFromConnections(connection)}
                              className="text-xs bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded"
                            >
                              Add
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {connections.length === 0 && !loadingConnections && (
                <div className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                  No connected people found. 
                  <Link href="/connect" className="text-blue-600 hover:underline ml-1">
                    Connect with people first
                  </Link>
                </div>
              )}
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="btn bg-blue-600 hover:bg-blue-700 text-white"
              >
                Add Project
              </button>
              <button
                type="button"
                onClick={onClose}
                className="btn bg-gray-300 hover:bg-gray-400 text-gray-700"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState(allProjects);
  const [filter, setFilter] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleAddProject = (newProject: any) => {
    setProjects(prev => [...prev, newProject]);
  };

  const filteredProjects = projects.filter(project => {
    const matchesFilter = filter === 'all' || project.status === filter;
    const matchesSearch = project.teamName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const activeProjects = projects.filter(p => p.status === 'active').length;
  const completedProjects = projects.filter(p => p.status === 'completed').length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="w-full flex justify-between items-center gap-4 px-6 py-4 bg-white dark:bg-gray-800 shadow-sm">
        <div className="flex items-center gap-3">
          <Link href="/">
            <Image
              className="dark:invert"
              src="/next.svg"
              alt="Hackathon Hub"
              width={120}
              height={24}
            />
          </Link>
          <span className="text-xl font-bold">/ Projects</span>
        </div>
        <div className="flex gap-3">
          <Link href="/connect" className="btn btn-login">Connect</Link>
          <Link href="/login" className="btn btn-login">Login</Link>
          <Link href="/register" className="btn btn-register">Register</Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">All Projects</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
            Discover innovative projects from hackathons and coding events
          </p>
          
          {/* Stats */}
          <div className="flex gap-6 mb-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
              <div className="text-2xl font-bold text-green-600">{activeProjects}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Active Projects</div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
              <div className="text-2xl font-bold text-blue-600">{completedProjects}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Completed Projects</div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
              <div className="text-2xl font-bold text-gray-600 dark:text-gray-300">{projects.length}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Total Projects</div>
            </div>
          </div>

          {/* Add Project Button */}
          <div className="mb-6">
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="btn bg-green-600 hover:bg-green-700 text-white"
            >
              + Add New Project
            </button>
          </div>

          {/* Filters and Search */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <input
              type="text"
              placeholder="Search projects, technologies, or teams..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            >
              <option value="all">All Projects</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
              <option value="submitted">Submitted</option>
            </select>
          </div>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-500 dark:text-gray-400 text-lg">
              {searchTerm ? 'No projects found matching your search.' : 'No projects found.'}
            </div>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </main>

      <footer className="bg-white dark:bg-gray-800 py-8 px-6 mt-16 border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-6 justify-center items-center text-sm">
          <Link href="/" className="hover:underline">Home</Link>
          <Link href="/connect" className="hover:underline">Connect</Link>
          <a href="https://github.com" className="hover:underline" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </footer>

      {/* Add Project Modal */}
      <AddProjectModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddProject}
      />
    </div>
  );
}
