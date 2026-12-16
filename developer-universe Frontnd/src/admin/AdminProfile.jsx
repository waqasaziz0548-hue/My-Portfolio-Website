
import { useEffect, useState } from 'react';
import {
  getPortfolioProfile,
  updateAdminProfile,
} from '../services/api';
import './admin.css';

const INITIAL_FORM = {
  fullName: '',
  professionalTitle: '',
  shortBio: '',
  fullBio: '',
  email: '',
  phone: '',
  location: '',
  university: '',
  degree: '',
  profileImage: '',
  linkedinUrl: '',
  githubUrl: '',
  websiteUrl: '',
};

export default function AdminProfile() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let active = true;

    const loadProfile = async () => {
      try {
        const response = await getPortfolioProfile();

        if (active) {
          setForm({
            ...INITIAL_FORM,
            ...(response.data || {}),
          });
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Could not load profile.');
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadProfile();

    return () => {
      active = false;
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setNotice('');

    try {
      const payload = {
        ...form,
        email: form.email.trim() || null,
        profileImage: form.profileImage.trim() || null,
        linkedinUrl: form.linkedinUrl.trim() || null,
        githubUrl: form.githubUrl.trim() || null,
        websiteUrl: form.websiteUrl.trim() || null,
      };

      const response = await updateAdminProfile(payload);

      setForm((current) => ({
        ...current,
        ...(response.data || {}),
      }));

      setNotice('Profile updated successfully.');
    } catch (err) {
      setError(err.message || 'Could not update profile.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="admin-profile"><p>Loading profile...</p></div>;
  }

  return (
    <div className="admin-profile">
      <header className="admin-profile-header">
        <div>
          <p>PORTFOLIO MANAGEMENT</p>
          <h1>Professional Profile</h1>
          <span>Manage your public portfolio information.</span>
        </div>
      </header>

      {error && (
        <div className="admin-profile-error" role="alert">
          {error}
        </div>
      )}

      {notice && (
        <div className="admin-profile-success" role="status">
          {notice}
        </div>
      )}

      <form className="admin-profile-form" onSubmit={handleSave}>
        <section>
          <h2>Personal Information</h2>

          <div className="admin-profile-grid">
            {[
              ['fullName', 'Full Name'],
              ['professionalTitle', 'Professional Title'],
              ['email', 'Email'],
              ['phone', 'Phone'],
              ['location', 'Location'],
              ['university', 'University'],
              ['degree', 'Degree'],
            ].map(([name, label]) => (
              <label key={name}>
                {label}
                <input
                  name={name}
                  value={form[name] || ''}
                  onChange={handleChange}
                />
              </label>
            ))}
          </div>
        </section>

        <section>
          <h2>Biography</h2>

          <label>
            Short Bio
            <textarea
              name="shortBio"
              maxLength={500}
              value={form.shortBio || ''}
              onChange={handleChange}
              rows={3}
            />
          </label>

          <label>
            Full Biography
            <textarea
              name="fullBio"
              maxLength={10000}
              value={form.fullBio || ''}
              onChange={handleChange}
              rows={6}
            />
          </label>
        </section>

        <section>
          <h2>Social Links & Profile Image</h2>

          <div className="admin-profile-grid">
            {[
              ['linkedinUrl', 'LinkedIn URL'],
              ['githubUrl', 'GitHub URL'],
              ['websiteUrl', 'Website URL'],
              ['profileImage', 'Profile Image URL'],
            ].map(([name, label]) => (
              <label key={name}>
                {label}
                <input
                  type="url"
                  name={name}
                  value={form[name] || ''}
                  onChange={handleChange}
                  placeholder="https://"
                />
              </label>
            ))}
          </div>
        </section>

        <button
          className="admin-profile-save"
          type="submit"
          disabled={saving}
        >
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
}
