// frontend/components/ManagePrograms.jsx - CREATE NEW FILE
import React, { useState, useEffect } from 'react';
import './ManageUsers.css'; // Same CSS use karenge

const ManagePrograms = () => {
  const [programs, setPrograms] = useState([]);
  const [universities, setUniversities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    universityId: '',
    universityName: '',
    duration: '',
    fee: '',
    eligibility: '',
    description: ''
  });

  // Fetch programs and universities
  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');
      
      // Fetch programs
      const programsRes = await fetch('http://localhost:5000/api/admin/programs', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const programsData = await programsRes.json();
      if (programsData.success) {
        setPrograms(programsData.programs);
      }
      
      // Fetch universities for dropdown
      const uniRes = await fetch('http://localhost:5000/api/admin/universities', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const uniData = await uniRes.json();
      if (uniData.success) {
        setUniversities(uniData.universities);
      }
      
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Handle form input
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // If university is selected, auto-fill universityName
    if (name === 'universityId') {
      const selectedUni = universities.find(u => u._id === value);
      setFormData({
        ...formData,
        universityId: value,
        universityName: selectedUni ? selectedUni.name : ''
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Add new program
  const handleAddProgram = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/admin/programs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      if (data.success) {
        alert('Program added successfully!');
        setShowAddModal(false);
        setFormData({
          name: '', universityId: '', universityName: '', 
          duration: '', fee: '', eligibility: '', description: ''
        });
        fetchData();
      } else {
        alert(data.message || 'Error adding program');
      }
    } catch (error) {
      alert('Server error');
    }
  };

  // Update program
  const handleUpdateProgram = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/admin/programs/${selectedProgram._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      if (data.success) {
        alert('Program updated successfully!');
        setShowEditModal(false);
        fetchData();
      } else {
        alert(data.message || 'Error updating program');
      }
    } catch (error) {
      alert('Server error');
    }
  };

  // Delete program
  const handleDeleteProgram = async (id) => {
    if (!window.confirm('Are you sure you want to delete this program?')) return;
    
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/admin/programs/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      const data = await response.json();
      if (data.success) {
        alert('Program deleted successfully!');
        fetchData();
      } else {
        alert(data.message || 'Error deleting program');
      }
    } catch (error) {
      alert('Server error');
    }
  };

  // Open edit modal
  const openEditModal = (program) => {
    setSelectedProgram(program);
    setFormData({
      name: program.name,
      universityId: program.universityId || '',
      universityName: program.universityName || '',
      duration: program.duration || '',
      fee: program.fee || '',
      eligibility: program.eligibility || '',
      description: program.description || ''
    });
    setShowEditModal(true);
  };

  if (loading) {
    return <div className="loading">Loading programs...</div>;
  }

  return (
    <div className="manage-users-container">
      <div className="users-header">
        <h2>Manage Programs</h2>
        <button 
          className="btn-add-user"
          onClick={() => setShowAddModal(true)}
        >
          <i className="fas fa-plus"></i> Add New Program
        </button>
      </div>

      <div className="users-table-container">
        <table className="users-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Program Name</th>
              <th>University</th>
              <th>Duration</th>
              <th>Fee</th>
              <th>Eligibility</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {programs.length === 0 ? (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center', padding: '30px' }}>
                  No programs added yet. Click "Add New Program" to create one.
                </td>
              </tr>
            ) : (
              programs.map((program, index) => (
                <tr key={program._id}>
                  <td>{index + 1}</td>
                  <td>
                    <div className="program-info">
                      <strong>{program.name}</strong>
                    </div>
                  </td>
                  <td>
                    <span className="university-badge">
                      {program.universityName || 'N/A'}
                    </span>
                  </td>
                  <td>{program.duration || '-'}</td>
                  <td>{program.fee || '-'}</td>
                  <td>
                    <div className="eligibility-tag">
                      {program.eligibility ? program.eligibility.substring(0, 30) + '...' : '-'}
                    </div>
                  </td>
                  <td className="actions">
                    <button 
                      className="btn-edit"
                      onClick={() => openEditModal(program)}
                    >
                      <i className="fas fa-edit"></i> Edit
                    </button>
                    <button 
                      className="btn-delete"
                      onClick={() => handleDeleteProgram(program._id)}
                    >
                      <i className="fas fa-trash"></i> Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add Program Modal */}
      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Add New Program</h3>
              <button className="modal-close" onClick={() => setShowAddModal(false)}>×</button>
            </div>
            <form onSubmit={handleAddProgram}>
              <div className="form-group">
                <label>Program Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g., BSCS, MBBS, BBA"
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Select University *</label>
                <select
                  name="universityId"
                  value={formData.universityId}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select University</option>
                  {universities.map(uni => (
                    <option key={uni._id} value={uni._id}>
                      {uni.name} - {uni.location}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="form-row">
                <div className="form-group half-width">
                  <label>Duration</label>
                  <input
                    type="text"
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                    placeholder="e.g., 4 years"
                  />
                </div>
                
                <div className="form-group half-width">
                  <label>Fee (Annual)</label>
                  <input
                    type="text"
                    name="fee"
                    value={formData.fee}
                    onChange={handleInputChange}
                    placeholder="e.g., Rs. 200,000"
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label>Eligibility Criteria</label>
                <input
                  type="text"
                  name="eligibility"
                  value={formData.eligibility}
                  onChange={handleInputChange}
                  placeholder="e.g., F.Sc Pre-Medical with 60% marks"
                />
              </div>
              
              <div className="form-group">
                <label>Program Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Brief description about the program..."
                  rows="3"
                />
              </div>
              
              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowAddModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-submit">
                  Add Program
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Program Modal */}
      {showEditModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Edit Program</h3>
              <button className="modal-close" onClick={() => setShowEditModal(false)}>×</button>
            </div>
            <form onSubmit={handleUpdateProgram}>
              <div className="form-group">
                <label>Program Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Select University *</label>
                <select
                  name="universityId"
                  value={formData.universityId}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select University</option>
                  {universities.map(uni => (
                    <option key={uni._id} value={uni._id}>
                      {uni.name} - {uni.location}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="form-row">
                <div className="form-group half-width">
                  <label>Duration</label>
                  <input
                    type="text"
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                  />
                </div>
                
                <div className="form-group half-width">
                  <label>Fee (Annual)</label>
                  <input
                    type="text"
                    name="fee"
                    value={formData.fee}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label>Eligibility Criteria</label>
                <input
                  type="text"
                  name="eligibility"
                  value={formData.eligibility}
                  onChange={handleInputChange}
                />
              </div>
              
              <div className="form-group">
                <label>Program Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                />
              </div>
              
              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={() => setShowEditModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-submit">
                  Update Program
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManagePrograms;