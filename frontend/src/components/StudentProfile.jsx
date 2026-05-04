import React, { useState, useEffect } from "react";
import "./StudentProfile.css";

const StudentProfile = () => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    educationLevel: "Intermediate",
    intermediateStream: "",
    marks: "",
    skills: "",
    interests: "",
    budget: "",
  });

  const [photo, setPhoto] = useState(
    "https://cdn-icons-png.flaticon.com/512/847/847969.png"
  );

  useEffect(() => {


    
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const res = await fetch("http://localhost:5000/api/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        console.log("FETCH PROFILE:", data);

        if (data.success && data.profile) {
          setForm({
            fullName: data.profile.fullName || "",
            email: data.profile.email || "",
            phone: data.profile.phone || "",
            city: data.profile.city || "",
            educationLevel: "Intermediate",
            intermediateStream: data.profile.intermediateStream || "",
            marks: data.profile.marks || "",
            skills: data.profile.skills?.join(", ") || "",
            interests: data.profile.interests?.join(", ") || "",
            budget: data.profile.budget || "",
          });
setPhoto(data.profile.photo || defaultImage);
        }
      } catch (err) {
        console.error("Profile fetch error:", err);
      }
    };

    fetchProfile();
  }, []);

  
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
const handlePhotoChange = (e) => {
  const file = e.target.files[0];
  if (!file) return;


  if (file.size < 100000) {
    const reader = new FileReader();
    reader.onloadend = () => {
      setPhoto(reader.result);
    };
    reader.readAsDataURL(file);
  } else {

    setPhoto(URL.createObjectURL(file));
  }
};



const handleSubmit = async (e) => {
  e.preventDefault();
  console.log("Form data before submit:", form);

  const token = localStorage.getItem("token");
  if (!token) {
    alert("Please login again");
    return;
  }

  try {

    const userStr = localStorage.getItem("user");
    const userData = userStr ? JSON.parse(userStr) : {};
    console.log("Current user data:", userData);


    const sendData = {
      fullName: form.fullName || "",
      email: form.email || userData.email || "", 
      phone: form.phone || "",
      city: form.city || "",
      photo: photo || "https://cdn-icons-png.flaticon.com/512/847/847969.png",
      educationLevel: form.educationLevel || "Intermediate",
      intermediateStream: form.intermediateStream || "",
      marks: form.marks || "",
      skills: form.skills || "",
      interests: form.interests || "",
      budget: form.budget || "0"
    };

    console.log("Sending data to backend:", sendData);

   
    const response = await fetch("http://localhost:5000/api/profile", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify(sendData)
    });

    const result = await response.json();
    console.log("Backend response:", result);

    if (result.success) {
      alert(" Profile saved successfully!");
    } else {
      alert(` Error: ${result.message}`);
    }
  } catch (error) {
    console.error("Error saving profile:", error);
    alert(" Server error. Check console for details.");
  }
};


  return (
    <div className="student-profile-wrapper">
      <div className="profile-cover"></div>

      <div className="student-card">
        <div className="profile-pic-box">
  <img src={photo} className="profile-pic" alt="Profile" />
  <label className="edit-photo">
    <input type="file" accept="image/*" onChange={handlePhotoChange} />
    <span className="camera-icon">📷</span> {/* camera icon */}
  </label>
</div>

        <h2 className="student-name">{form.fullName || "Your Name"}</h2>
        <p className="student-city">{form.city || "Your City"}</p>

        <form   className="student-form    student-profile-specific-form" onSubmit={handleSubmit}>
          <h3 className="section-title">Personal Information</h3>

          <div className="row">
            <div className="field">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="row">
            <div className="field">
              <label>Phone</label>
              <input
                type="text"
                name="phone"
                value={form.phone}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label>City</label>
              <input
                type="text"
                name="city"
                value={form.city}
                onChange={handleChange}
              />
            </div>
          </div>

          <h3 className="section-title">Education</h3>

          <div className="row  education-row">
            <div className="field  widthlong">
              <label>Level</label>
              <input value="Intermediate" readOnly />
            </div>

            <div className="field fie">
              <label>Stream</label>
              <select
                name="intermediateStream"
                value={form.intermediateStream}
                onChange={handleChange}
              >
                <option value="">Select</option>
                <option value="Pre-Medical">Pre-Medical</option>
                <option value="Pre-Engineering">Pre-Engineering</option>
                <option value="ICS">ICS</option>
                <option value="ICOM">I.Com</option>
                <option value="FA">FA</option>
              </select>
            </div>
          </div>

          <div className="row">
            <div className="field">
              <label>Marks</label>
              <input
                name="marks"
                value={form.marks}
                onChange={handleChange}
              />
            </div>
          </div>

          <h3 className="section-title">Additional Info</h3>

          <div className="row">
            <div className="field">
              <label>Skills</label>
              <input
                name="skills"
                value={form.skills}
                onChange={handleChange}
              />
            </div>

            <div className="field">
              <label>Interests</label>
              <input
                name="interests"
                value={form.interests}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="row">
            <div className="field">
              <label>Budget</label>
              <input
                name="budget"
                value={form.budget}
                onChange={handleChange}
              />
            </div>
          </div>

          <button className="save-btn" type="submit">
            Save Profile
          </button>
        </form>
      </div>
    </div>
  );
};

export default StudentProfile;









