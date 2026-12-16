function Student({ name, age,  isEmployee, skills,user }) {
  return (
    <div>
      <h2>Name: {name}</h2>
      <h2>Age: {age}</h2>
      <h2>IsEmployee:{isEmployee?"yes working":"not working"}</h2>
      <h2>Skills:{skills.map((v)=>v)}</h2>
      <h2>User:{user.city}</h2>
    </div>
  );
}

export default Student;