
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  getAdminProjects,
  createAdminProject,
  updateAdminProject,
  deleteAdminProject,
  uploadProjectThumbnail,
  uploadProjectImages,
} from '../services/api';
import './admin.css';

const EMPTY_FORM = {
  projectName: '',
  slug: '',
  shortDescription: '',
  fullDescription: '',
  problemStatement: '',
  solution: '',
  techStack: '',
  category: '',
  githubUrl: '',
  liveDemoUrl: '',
  videoUrl: '',
  projectStatus: 'Completed',
  isFeatured: false,
  displayOrder: 0,
};

const STATUSES = ['Completed', 'InProgress', 'Concept', 'Archived'];

export default function AdminProjects() {
  const [projects, setProjects] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
  });

  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const [thumbnail, setThumbnail] = useState(null);
  const [gallery, setGallery] = useState([]);

  const loadProjects = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await getAdminProjects({
        page,
        limit: 10,
        ...(search ? { search } : {}),
      });

      setProjects(response.data || []);
      setPagination(response.pagination || {
        page: 1,
        limit: 10,
        total: 0,
      });
    } catch (err) {
      setError(err.message || 'Could not load projects.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, [page, search]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    setSearch(searchInput.trim());
  };

  const openCreateForm = () => {
    setEditingProject(null);
    setForm(EMPTY_FORM);
    setThumbnail(null);
    setGallery([]);
    setError('');
    setNotice('');
    setShowForm(true);
  };

  const openEditForm = (project) => {
    setEditingProject(project);

    setForm({
      projectName: project.projectName || '',
      slug: project.slug || '',
      shortDescription: project.shortDescription || '',
      fullDescription: project.fullDescription || '',
      problemStatement: project.problemStatement || '',
      solution: project.solution || '',
      techStack: Array.isArray(project.techStack)
        ? project.techStack.join(', ')
        : '',
      category: project.category || '',
      githubUrl: project.githubUrl || '',
      liveDemoUrl: project.liveDemoUrl || '',
      videoUrl: project.videoUrl || '',
      projectStatus: project.projectStatus || 'Completed',
      isFeatured: Boolean(project.isFeatured),
      displayOrder: project.displayOrder ?? 0,
    });

    setThumbnail(null);
    setGallery([]);
    setError('');
    setNotice('');
    setShowForm(true);
  };

  const handleFieldChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setNotice('');

    try {
      const payload = {
        projectName: form.projectName.trim(),
        shortDescription: form.shortDescription.trim(),
        techStack: form.techStack
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean),
        fullDescription: form.fullDescription.trim(),
        problemStatement: form.problemStatement.trim(),
        solution: form.solution.trim(),
        category: form.category.trim(),
        githubUrl: form.githubUrl.trim() || null,
        liveDemoUrl: form.liveDemoUrl.trim() || null,
        videoUrl: form.videoUrl.trim() || null,
        projectStatus: form.projectStatus,
        isFeatured: form.isFeatured,
        displayOrder: Number(form.displayOrder) || 0,
      };

      if (form.slug.trim()) {
        payload.slug = form.slug.trim();
      }

      let projectId;

      if (editingProject) {
        await updateAdminProject(editingProject.projectId, payload);
        projectId = editingProject.projectId;
      } else {
        const response = await createAdminProject(payload);
        projectId = response.data.projectId;
      }

      if (thumbnail) {
        await uploadProjectThumbnail(projectId, thumbnail);
      }

      if (gallery.length > 0) {
        await uploadProjectImages(projectId, gallery);
      }

      setShowForm(false);
      setEditingProject(null);
      setThumbnail(null);
      setGallery([]);
      setNotice('Project saved successfully.');

      await loadProjects();
    } catch (err) {
      setError(err.message || 'Could not save project.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (project) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${project.projectName}"?`
    );

    if (!confirmed) return;

    setError('');
    setNotice('');

    try {
      await deleteAdminProject(project.projectId);
      setNotice('Project deleted successfully.');

      if (projects.length === 1 && page > 1) {
        setPage((current) => current - 1);
      } else {
        await loadProjects();
      }
    } catch (err) {
      setError(err.message || 'Could not delete project. You may not have permission.');
    }
  };

  const totalPages = Math.max(
    1,
    Math.ceil(pagination.total / pagination.limit)
  );

  return (
    <div className="admin-messages admin-projects">
      <div className="admin-messages-header">
        <div>
          <p>PORTFOLIO MANAGEMENT</p>
          <h1>Projects Management</h1>
          <span>{pagination.total} total projects</span>
        </div>

        <div className="admin-project-header-actions">
          <Link to="/admin/dashboard" className="admin-project-back">
            Dashboard
          </Link>

          <button
            className="admin-project-add"
            onClick={openCreateForm}
          >
            + Add Project
          </button>
        </div>
      </div>

      <div className="admin-message-toolbar">
        <form onSubmit={handleSearch}>
          <input
            type="search"
            placeholder="Search project name, description or technology..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
      </div>

      {error && (
        <div className="admin-message-error" role="alert">
          {error}
        </div>
      )}

      {notice && (
        <div className="admin-project-notice" role="status">
          {notice}
        </div>
      )}

      <div className="admin-message-table-wrap">
        {loading ? (
          <p className="admin-message-empty">Loading projects...</p>
        ) : projects.length === 0 ? (
          <p className="admin-message-empty">
            No projects found. Add your first project.
          </p>
        ) : (
          <table className="admin-message-table">
            <thead>
              <tr>
                <th>Project</th>
                <th>Technologies</th>
                <th>Status</th>
                <th>Featured</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {projects.map((project) => (
                <tr key={project.projectId}>
                  <td>
                    <strong>{project.projectName}</strong>
                    <small>{project.category || 'Uncategorized'}</small>
                  </td>

                  <td>
                    {Array.isArray(project.techStack)
                      ? project.techStack.join(', ')
                      : 'Not specified'}
                  </td>

                  <td>
                    <span className="message-status">
                      {project.projectStatus}
                    </span>
                  </td>

                  <td>{project.isFeatured ? 'Yes' : 'No'}</td>

                  <td>
                    <div className="admin-project-actions">
                      <button
                        className="message-view-button"
                        onClick={() => openEditForm(project)}
                      >
                        Edit
                      </button>

                      <button
                        className="admin-project-delete"
                        onClick={() => handleDelete(project)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="admin-message-pagination">
        <button
          disabled={page <= 1 || loading}
          onClick={() => setPage((current) => current - 1)}
        >
          Previous
        </button>

        <span>Page {page} of {totalPages}</span>

        <button
          disabled={page >= totalPages || loading}
          onClick={() => setPage((current) => current + 1)}
        >
          Next
        </button>
      </div>

      {showForm && (
        <div className="admin-message-overlay">
          <div className="admin-message-modal admin-project-modal">
            <button
              className="admin-message-close"
              onClick={() => setShowForm(false)}
              aria-label="Close form"
              disabled={saving}
            >
              ×
            </button>

            <p>PROJECT DETAILS</p>
            <h2>{editingProject ? 'Edit Project' : 'Add New Project'}</h2>

            <form onSubmit={handleSave} className="admin-project-form">
              <label>
                Project Name *
                <input
                  name="projectName"
                  value={form.projectName}
                  onChange={handleFieldChange}
                  maxLength={150}
                  required
                />
              </label>

              <label>
                Project Slug
                <input
                  name="slug"
                  value={form.slug}
                  onChange={handleFieldChange}
                  placeholder="my-project (optional)"
                  maxLength={160}
                />
              </label>

              <label>
                Short Description *
                <textarea
                  name="shortDescription"
                  value={form.shortDescription}
                  onChange={handleFieldChange}
                  maxLength={500}
                  required
                />
              </label>

              <label>
                Full Description
                <textarea
                  name="fullDescription"
                  value={form.fullDescription}
                  onChange={handleFieldChange}
                  maxLength={20000}
                />
              </label>

              <label>
                Problem Statement
                <textarea
                  name="problemStatement"
                  value={form.problemStatement}
                  onChange={handleFieldChange}
                  maxLength={20000}
                />
              </label>

              <label>
                Solution
                <textarea
                  name="solution"
                  value={form.solution}
                  onChange={handleFieldChange}
                  maxLength={20000}
                />
              </label>

              <label>
                Technologies (comma separated)
                <input
                  name="techStack"
                  value={form.techStack}
                  onChange={handleFieldChange}
                  placeholder="React, Node.js, SQL Server"
                />
              </label>

              <label>
                Category
                <input
                  name="category"
                  value={form.category}
                  onChange={handleFieldChange}
                  maxLength={50}
                  placeholder="Web Development"
                />
              </label>

              <label>
                GitHub URL
                <input
                  type="url"
                  name="githubUrl"
                  value={form.githubUrl}
                  onChange={handleFieldChange}
                  placeholder="https://github.com/..."
                />
              </label>

              <label>
                Live Demo URL
                <input
                  type="url"
                  name="liveDemoUrl"
                  value={form.liveDemoUrl}
                  onChange={handleFieldChange}
                  placeholder="https://..."
                />
              </label>

              <label>
                Video URL
                <input
                  type="url"
                  name="videoUrl"
                  value={form.videoUrl}
                  onChange={handleFieldChange}
                  placeholder="https://..."
                />
              </label>

              <label>
                Project Status
                <select
                  name="projectStatus"
                  value={form.projectStatus}
                  onChange={handleFieldChange}
                >
                  {STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Display Order
                <input
                  type="number"
                  name="displayOrder"
                  min="0"
                  max="100000"
                  value={form.displayOrder}
                  onChange={handleFieldChange}
                />
              </label>

              <label className="admin-project-checkbox">
                <input
                  type="checkbox"
                  name="isFeatured"
                  checked={form.isFeatured}
                  onChange={handleFieldChange}
                />
                Show as Featured Project
              </label>

              <div className="admin-project-upload">
                <label htmlFor="project-thumbnail">
                  Project Thumbnail
                </label>
                <input
                  id="project-thumbnail"
                  type="file"
                  accept="image/*"
                  onChange={(e) => setThumbnail(e.target.files?.[0] || null)}
                />
                <small>
                  {thumbnail ? thumbnail.name : 'Choose one image, maximum 5 MB.'}
                </small>
              </div>

              <div className="admin-project-upload">
                <label htmlFor="project-gallery">
                  Project Gallery Images
                </label>
                <input
                  id="project-gallery"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => setGallery(Array.from(e.target.files || []))}
                />
                <small>
                  {gallery.length
                    ? `${gallery.length} image(s) selected`
                    : 'Choose up to 5 images, maximum 5 MB each.'}
                </small>
              </div>

              <button
                type="submit"
                className="admin-project-save"
                disabled={saving}
              >
                {saving
                  ? 'Saving Project...'
                  : editingProject
                    ? 'Update Project'
                    : 'Create Project'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
