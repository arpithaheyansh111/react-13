import Student from "./Student";

function Parent() {
const name="Arpitha"
  return (
    <div>
      <h1>Parent Component</h1>
      <Student
        name={name}
        age={25}
        isEmployee={true}
        skills={["React", "JavaScript", "CSS"]}
        user={{ city: "Bangalore" }}
      />
    </div>
  );
}

export default Parent;
