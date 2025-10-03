import React from "react";

export default function ExperienceEducative({
  etablissement,
  setEtablissement,
  diplome,
  setDiplome,
  dateDebut,
  setDateDebut,
  dateFin,
  setDateFin,
}) {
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
    marginBottom: "20px",
  };

  return (
    <div style={formContainerStyle}>
      <h2 style={{ color: "red", fontStyle: "oblique" }}>
        Expérience éducative
      </h2>

      <div style={divStyle}>
        <label htmlFor="etablissement" style={labelStyle}>
          Nom de l’établissement :
        </label>
        <input
          id="etablissement"
          type="text"
          value={etablissement}
          onChange={(e) => setEtablissement(e.target.value)}
          style={inputStyle}
        />
      </div>

      <div style={divStyle}>
        <label htmlFor="diplome" style={labelStyle}>
          Diplôme / Titre d’étude :
        </label>
        <input
          id="diplome"
          type="text"
          value={diplome}
          onChange={(e) => setDiplome(e.target.value)}
          style={inputStyle}
        />
      </div>

      <div style={divStyle}>
        <label htmlFor="dateDebut" style={labelStyle}>
          Date de début :
        </label>
        <input
          id="dateDebut"
          type="date"
          value={dateDebut}
          onChange={(e) => setDateDebut(e.target.value)}
          style={inputStyle}
        />
      </div>

      <div style={divStyle}>
        <label htmlFor="dateFin" style={labelStyle}>
          Date de fin :
        </label>
        <input
          id="dateFin"
          type="date"
          value={dateFin}
          onChange={(e) => setDateFin(e.target.value)}
          style={inputStyle}
        />
      </div>
    </div>
  );
}
