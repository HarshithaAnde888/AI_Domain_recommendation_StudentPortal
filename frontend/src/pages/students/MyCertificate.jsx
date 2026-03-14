export default function MyCertificate() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div style={{ padding: "40px" }}>
      <h2>My Certificates</h2>

      {user?.certificates?.length > 0 ? (
        user.certificates.map((cert, i) => (
          <div key={i} style={{ marginBottom: "20px" }}>
            <h4>{cert.title}</h4>
            <a href={cert.link} target="_blank">View Certificate</a>
          </div>
        ))
      ) : (
        <p>No certificates uploaded.</p>
      )}
    </div>
  );
}