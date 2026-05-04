import React, { useState, useEffect } from 'react';
import './ManageUsers.css';

const ManageUniversities = () => {
  const [universities, setUniversities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedUniversity, setSelectedUniversity] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    ranking: '',
    fee: '',
    website: '',
    programs: '',
    acceptanceRate: '',
    scholarship: '',
    description: ''
  });

  // Fetch universities
  const fetchUniversities = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/admin/universities', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (data.success) {
        setUniversities(data.universities);
      }
    } catch (error) {
      console.error('Error fetching universities:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUniversities();
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddUniversity = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/admin/universities', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      if (data.success) {
        alert('University added successfully!');
        setShowAddModal(false);
        setFormData({
          name: '', location: '', ranking: '', fee: '', 
          website: '', programs: '', acceptanceRate: '', 
          scholarship: '', description: ''
        });
        fetchUniversities();
      }
    } catch (error) {
      alert('Server error');
    }
  };

  const handleUpdateUniversity = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/admin/universities/${selectedUniversity._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      if (data.success) {
        alert('University updated successfully!');
        setShowEditModal(false);
        fetchUniversities();
      }
    } catch (error) {
      alert('Server error');
    }
  };

  const handleDeleteUniversity = async (id) => {
    if (!window.confirm('Are you sure you want to delete this university?')) return;
    
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/admin/universities/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      const data = await response.json();
      if (data.success) {
        alert('University deleted successfully!');
        fetchUniversities();
      }
    } catch (error) {
      alert('Server error');
    }
  };

  const openEditModal = (university) => {
    setSelectedUniversity(university);
    setFormData({
      name: university.name,
      location: university.location,
      ranking: university.ranking || '',
      fee: university.fee || '',
      website: university.website || '',
      programs: Array.isArray(university.programs) ? university.programs.join(', ') : '',
      acceptanceRate: university.acceptanceRate || '',
      scholarship: university.scholarship || '',
      description: university.description || ''
    });
    setShowEditModal(true);
  };

  if (loading) {
    return <div className="loading">Loading universities...</div>;
  }

  return (
    <div className="manage-users-container">
      <div className="users-header">
        <h2>Manage Universities</h2>
        <button className="btn-add-user" onClick={() => setShowAddModal(true)}>
          <i className="fas fa-plus"></i> Add New University
        </button>
      </div>

      <div className="users-table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>University Name</th>
              <th>Location</th>
              <th>Ranking</th>
              <th>Fee</th>
                 <th>Website</th> 
              <th>Programs</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {universities.map((uni, index) => (
              <tr key={uni._id}>
                <td>{index + 1}</td>
                <td>
                  <div className="university-info">
                    <strong>{uni.name}</strong>
                    <small>{uni.website}</small>
                  </div>
                </td>
                <td>{uni.location}</td>
                <td>
                  <span className="ranking-badge">{uni.ranking || '-'}</span>
                </td>
                <td>{uni.fee || '-'}</td>

                 <td>  {/*  WEBSITE COLUMN */}
          {uni.website ? (
            <a href={uni.website} target="_blank" rel="noopener noreferrer" className="website-link">
              <i className="fas fa-external-link-alt"></i> Visit
            </a>
          ) : (
            '-'
          )}
        </td>
                <td>
                  <div className="programs-list">
                    {uni.programs?.slice(0, 3).map((prog, i) => (
                      <span key={i} className="program-tag">{prog}</span>
                    ))}
                    {uni.programs?.length > 3 && <span>+{uni.programs.length-3}</span>}
                  </div>
                </td>
                <td className="actions">
                  <button className="btn-edit" onClick={() => openEditModal(uni)}>
                    <i className="fas fa-edit"></i> Edit
                  </button>
                  <button className="btn-delete" onClick={() => handleDeleteUniversity(uni._id)}>
                    <i className="fas fa-trash"></i> Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Add New University</h3>
              <button className="modal-close" onClick={() => setShowAddModal(false)}>×</button>
            </div>
            <form onSubmit={handleAddUniversity}>
              <div className="form-group">
                <label>University Name *</label>
                <input type="text" name="name" value={formData.name} onChange={handleInputChange} required />
              </div>
              <div className="form-group">
                <label>Location *</label>
                <input type="text" name="location" value={formData.location} onChange={handleInputChange} required />
              </div>
              <div className="form-group">
                <label>Ranking</label>
                <input type="text" name="ranking" value={formData.ranking} onChange={handleInputChange} />
              </div>
              <div className="form-group">
                <label>Annual Fee</label>
                <input type="text" name="fee" value={formData.fee} onChange={handleInputChange} />
              </div>
              <div className="form-group">
                <label>Website</label>
                <input type="url" name="website" value={formData.website} onChange={handleInputChange} />
              </div>
              <div className="form-group">
                <label>Programs (comma separated) *</label>
                <input type="text" name="programs" value={formData.programs} onChange={handleInputChange} required />
              </div>
              <div className="form-group">
                <label>Acceptance Rate</label>
                <input type="text" name="acceptanceRate" value={formData.acceptanceRate} onChange={handleInputChange} />
              </div>
              <div className="form-group">
                <label>Scholarship</label>
                <select name="scholarship" value={formData.scholarship} onChange={handleInputChange}>
                  <option value="">Select</option>
                  <option value="Available">Available</option>
                  <option value="Merit-based">Merit-based</option>
                  <option value="Need-based">Need-based</option>
                  <option value="Not Available">Not Available</option>
                </select>
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea name="description" value={formData.description} onChange={handleInputChange} rows="3" />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button type="submit" className="btn-submit">Add University</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Edit University</h3>
              <button className="modal-close" onClick={() => setShowEditModal(false)}>×</button>
            </div>
            <form onSubmit={handleUpdateUniversity}>
              <div className="form-group">
                <label>University Name *</label>
                <input type="text" name="name" value={formData.name} onChange={handleInputChange} required />
              </div>
              <div className="form-group">
                <label>Location *</label>
                <input type="text" name="location" value={formData.location} onChange={handleInputChange} required />
              </div>
              <div className="form-group">
                <label>Ranking</label>
                <input type="text" name="ranking" value={formData.ranking} onChange={handleInputChange} />
              </div>
              <div className="form-group">
                <label>Annual Fee</label>
                <input type="text" name="fee" value={formData.fee} onChange={handleInputChange} />
              </div>
              <div className="form-group">
                <label>Website</label>
                <input type="url" name="website" value={formData.website} onChange={handleInputChange} />
              </div>
              <div className="form-group">
                <label>Programs (comma separated) *</label>
                <input type="text" name="programs" value={formData.programs} onChange={handleInputChange} required />
              </div>
              <div className="form-group">
                <label>Acceptance Rate</label>
                <input type="text" name="acceptanceRate" value={formData.acceptanceRate} onChange={handleInputChange} />
              </div>
              <div className="form-group">
                <label>Scholarship</label>
                <select name="scholarship" value={formData.scholarship} onChange={handleInputChange}>
                  <option value="">Select</option>
                  <option value="Available">Available</option>
                  <option value="Merit-based">Merit-based</option>
                  <option value="Need-based">Need-based</option>
                  <option value="Not Available">Not Available</option>
                </select>
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea name="description" value={formData.description} onChange={handleInputChange} rows="3" />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowEditModal(false)}>Cancel</button>
                <button type="submit" className="btn-submit">Update University</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );


  
};

export default ManageUniversities;








