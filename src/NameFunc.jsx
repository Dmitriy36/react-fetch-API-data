export function NameFunc({ name, age, lulz, isProgrammer }) {
  console.log("is Programmer: ", isProgrammer);
  return (
    <div>
      {name} is {age} years old. also {lulz} {lulz}
    </div>
  );
}
