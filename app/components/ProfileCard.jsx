export default function ProfileCard() {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "20px",
      borderRadius: "10px",
      boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
      maxWidth: "400px",
      margin: "20px auto",
      textAlign: "center"
    }}>
      <img 
        src ="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbtFKAl6sa9lm4H0DRUGxyrSP-Q2ZTbDXaSg&s"
        alt="Profile" 
        style={{ borderRadius: "50%", marginBottom: "15px" }}
      />
      <h2>Rainier R. Adlawan</h2>
      <p>Age: 19</p>
      <p>Someone who values honesty, creativity, and meaningful connections. I believe in working hard, staying humble, and appreciating the little things in life..
      </p>
    </div>
  );
}