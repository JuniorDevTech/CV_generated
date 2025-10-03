export default function ExperiencePratique({
  entreprise,
  setEntreprise,
  poste,
  setPoste,
  responsabilite,
  setResponsabilite,
  dateDebutP,
  setDateDebutP,
  dateFinP,
  setDateFinP,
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
        Expérience pratique
      </h2>

      <div style={divStyle}>
        <label htmlFor="entreprise" style={labelStyle}>
          Nom de l’entreprise :
        </label>
        <input
          id="entreprise"
          type="text"
          value={entreprise}
          onChange={(e) => setEntreprise(e.target.value)}
          style={inputStyle}
        />
      </div>

      <div style={divStyle}>
        <label htmlFor="poste" style={labelStyle}>
          Intitulé du poste :
        </label>
        <input
          id="poste"
          type="text"
          value={poste}
          onChange={(e) => setPoste(e.target.value)}
          style={inputStyle}
        />
      </div>

      <div style={divStyle}>
        <label htmlFor="responsabilite" style={labelStyle}>
          Principales responsabilités :
        </label>
        <textarea
          id="responsabilite"
          value={responsabilite}
          onChange={(e) => setResponsabilite(e.target.value)}
          style={{
            ...inputStyle,
            height: "100px", // hauteur plus adaptée pour textarea
            resize: "vertical", // permet de redimensionner verticalement
          }}
        />
      </div>

      <div style={divStyle}>
        <label htmlFor="dateDebut" style={labelStyle}>
          Date de début :
        </label>
        <input
          id="dateDebut"
          type="date"
          value={dateDebutP}
          onChange={(e) => setDateDebutP(e.target.value)}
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
          value={dateFinP}
          onChange={(e) => setDateFinP(e.target.value)}
          style={inputStyle}
        />
      </div>
    </div>
  );
}
