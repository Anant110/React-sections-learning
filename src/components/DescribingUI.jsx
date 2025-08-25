
// A simple functional component using props
function WelcomeMessage({ name, age }) {
  return (
    <div>
      <h3>Hello, {name}!</h3>
      <p>I am {age} years old.</p>
    </div>
  );
}

// A list rendering example
function HobbiesList({ hobbies }) {
  return (
    <ul>
      {hobbies.map((hobby, index) => (
        <li key={index}>{hobby}</li>
      ))}
    </ul>
  );
}

export default function DescribingUI() {
  const user = {
    name: "Anant",
    age: 22,
    hobbies: ["Chess", "Badminton", "Swimming"],
  };

  return (
    <div style={{ border: "2px solid #4CAF50", padding: "10px", margin: "10px" }}>
      <h2>Describing the UI</h2>

      {/* Passing props */}
      <WelcomeMessage name={user.name} age={user.age} />

      <h4>My Hobbies:</h4>
      <HobbiesList hobbies={user.hobbies} />
    </div>
  );
}
