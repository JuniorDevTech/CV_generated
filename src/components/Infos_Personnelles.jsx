import React, { useState, useRef } from "react";

export default function Infos_Personnelles({
  nom,
  setNom,
  email,
  setEmail,
  telephone,
  setTelephone,
  setImage,
}) {
  const [localImage, setLocalImage] = useState(null);
  const fileInputRef = useRef(null);

  // Styles
  const inputStyle = {
    padding: "8px",
    width: "300px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  };

  const labelStyle = {
    display: "block",
    fontWeight: "bold",
    marginBottom: "5px",
    textAlign: "left",
  };

  const divStyle = {
    marginBottom: "15px",
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
  };

  const formContainerStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "center",
    width: "300px",
    padding: "30px",
    borderRadius: "8px",
    backgroundColor: "#fff",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
    margin: "0 0 20px",
  };

  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setLocalImage(imageUrl);
      if (setImage) setImage(file);
    }
  };

  return (
    <div style={formContainerStyle}>
      <h2 style={{ color: "red", fontStyle: "oblique" }}>
        Informations générales
      </h2>

      <div style={divStyle}>
        <label style={labelStyle}>Nom et Prenoms :</label>
        <input
          type="text"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          style={inputStyle}
        />
      </div>

      <div style={divStyle}>
        <label style={labelStyle}>Email :</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />
      </div>

      <div style={divStyle}>
        <label style={labelStyle}>Numéro Téléphone :</label>
        <input
          type="tel"
          value={telephone}
          onChange={(e) => setTelephone(e.target.value)}
          style={inputStyle}
        />
      </div>

      {/* Bouton pour ajouter une image */}
      <div style={{ marginTop: "15px" }}>
        <button
          type="button"
          onClick={handleButtonClick}
          style={{
            padding: "8px 15px",
            borderRadius: "6px",
            cursor: "pointer",
            backgroundColor: "#4CAF50",
            color: "#fff",
            border: "none",
            fontWeight: "bold",
          }}
        >
          Ajouter une image
        </button>
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleImageChange}
          style={{ display: "none" }}
        />
      </div>
    </div>
  );
}
