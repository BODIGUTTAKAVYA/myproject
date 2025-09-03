import React from "react";
import "./profile.css";

function Profile() {
    const user = {
        name: "Kavya B.",
        role: "Frontend Developer",
        bio: "Passionate about creating interactive UIs with React, JavaScript, and CSS.",
        location: "Hyderabad, India",
        avatar: "https://img.freepik.com/premium-photo/professional-indian-female-headshots-business-corporate-women_203363-204.jpg?w=2000", // Replace with your image URL
    };

    return (
        <div className="profile-container">
            <div className="profile-card">
                <img className="profile-avatar" src={user.avatar} alt={user.name} />
                <h2 className="profile-name">{user.name}</h2>
                <h4 className="profile-role">{user.role}</h4>
                <p className="profile-bio">{user.bio}</p>
                <p className="profile-location">📍 {user.location}</p>
                <button className="profile-btn">Follow</button>
            </div>
        </div>
    );
}

export default Profile;
