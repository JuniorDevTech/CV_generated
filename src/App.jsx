import { useState } from "react";
import Infos_Personnelles from "./components/Infos_Personnelles";
import Experience_educative from "./components/Experience_educative";
import Experience_pratique from "./components/Experience_pratique";

function DisplayProfile({ children }) {
  return <div>{children}</div>;
}

export default function App() {
  const [image, setImage] = useState(null);

  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    telephone: "",

    // Expérience éducative (si 1 seule, sinon voir tableau séparé)
    etablissement: "",
    diplome: "",
    dateDebutEtude: "",
    dateFinEtude: "",

    // Expérience professionnelle (idem)
    entreprise: "",
    poste: "",
    responsabilite: "",
    dateDebutP: "",
    dateFinP: "",
  });

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: "380px",
          padding: "20px",
          boxShadow: "2px 0 5px rgba(0,0,0,0.05)",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          overflowY: "auto",
        }}
      >
        <Infos_Personnelles
          nom={formData.nom}
          setNom={(value) => updateField("nom", value)}
          email={formData.email}
          setEmail={(value) => updateField("email", value)}
          telephone={formData.telephone}
          setTelephone={(value) => updateField("telephone", value)}
          setImage={setImage}
        />
        <Experience_educative
          etablissement={formData.etablissement}
          setEtablissement={(value) => updateField("etablissement", value)}
          diplome={formData.diplome}
          setDiplome={(value) => updateField("diplome", value)}
          dateDebut={formData.dateDebutEtude}
          setDateDebut={(value) => updateField("dateDebutEtude", value)}
          dateFin={formData.dateFinEtude}
          setDateFin={(value) => updateField("dateFinEtude", value)}
        />
        <Experience_pratique
          entreprise={formData.entreprise}
          setEntreprise={(value) => updateField("entreprise", value)}
          poste={formData.poste}
          setPoste={(value) => updateField("poste", value)}
          responsabilite={formData.responsabilite}
          setResponsabilite={(value) => updateField("responsabilite", value)}
          dateDebutP={formData.dateDebutP}
          setDateDebutP={(value) => updateField("dateDebutP", value)}
          dateFinP={formData.dateFinP}
          setDateFinP={(value) => updateField("dateFinP", value)}
        />
      </div>

      <div
        style={{
          flex: 1,
          padding: "20px",
          backgroundColor: "#f5f5f5",
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          height: "100vh",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            backgroundColor: "#fff",
            padding: "15px",
            borderRadius: "6px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          }}
        >
          <DisplayProfile>
            <div style={styless.educationContainer}>
              <div>
                {image && (
                  <div
                    style={{
                      width: 110,
                      height: 110,
                      padding: 5,
                      borderRadius: "12px",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                      display: "inline-block",
                    }}
                  >
                    <img
                      src={URL.createObjectURL(image)}
                      alt="Profil"
                      style={{
                        width: 100,
                        height: 100,
                        objectFit: "cover",
                        borderRadius: "8px",
                        border: "3px solid black",
                        display: "block",
                      }}
                    />
                  </div>
                )}
              </div>
              <div style={styless.dateContainer}>
                <h1 style={styless.educationTitle}>
                  {" "}
                  <span> Nom et prenoms : </span> {formData.nom}
                </h1>
                <p style={styless.educationText}>
                  {" "}
                  <span> Email : </span> {formData.email}
                </p>
                <p style={styless.educationText}>
                  <span> Numero de telephone : </span> {formData.telephone}
                </p>
              </div>
            </div>
          </DisplayProfile>
        </div>
        <div
          style={{
            backgroundColor: "#fff",
            padding: "15px",
            borderRadius: "6px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          }}
        >
          <DisplayProfile>
            <div style={styless.educationContainer}>
              <div>
                <p style={styless.educationTitle}>
                  Nom de l’établissement : {formData.etablissement}
                </p>
                <p style={styless.educationText}>
                  Diplôme : {formData.diplome}
                </p>
              </div>
              <div>
                <p style={styless.educationText}>
                  De : {formData.dateDebutEtude} à {formData.dateFinEtude}
                </p>
              </div>
            </div>
          </DisplayProfile>
        </div>
        <div
          style={{
            backgroundColor: "#fff",
            padding: "15px",
            borderRadius: "6px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          }}
        >
          <DisplayProfile>
            <div style={styless.educationContainer}>
              <div style={styless.dateContainer}>
                <h1 style={styless.educationTitle}>
                  Nom de l’entreprise : {formData.entreprise}
                </h1>
                <p style={styless.educationText}>
                  Poste occupé : {formData.poste}
                </p>
              </div>
              <div>
                <p style={styless.educationText}>
                  Principales responsabilités : {formData.responsabilite}
                </p>
                <p style={styless.educationText}>
                  De : {formData.dateDebutP} à {formData.dateFinP}
                </p>
              </div>
            </div>
          </DisplayProfile>
        </div>
      </div>
    </div>
  );
}

const styless = {
  educationContainer: {
    backgroundColor: "#ffffff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
    display: "flex",
    flexDirection: "column",
    gap: "5px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: "#333",
  },
  educationTitle: {
    fontSize: "1.4rem",
    color: "#2c3e50",
    marginBottom: "5px",
    fontWeight: "bold",
  },
  educationText: {
    fontSize: "1rem",
    color: "#555",
    margin: 0,
  },
  dateContainer: {
    borderTop: "1px solid #eee",
    paddingTop: "10px",
    marginTop: "10px",
  },
};
