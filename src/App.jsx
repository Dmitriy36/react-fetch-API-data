import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState();
  const [status, setStatus] = useState();

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(undefined); // this is to reset the error, everytime this useEffect is called.
    setUsers(undefined); // this is to reset the Users list, everytime this useEffect is called.
    fetch("https://jsonplaceholder.typicode.com/users", {
      signal: controller.signal,
    }) // fetch takes in a signal, this is to cancel a load
      .then((res) => {
        if (res.status === 200) {
          return res.json();
        } else {
          setStatus(res.status);
          return Promise.reject(res);
        }
      })
      .then((data) => {
        setUsers(data);
      })
      .catch((e) => setError(e))
      .finally(() => {
        setLoading(false);
      });

    return () => {
      controller.abort(); // to signal abort, don't run any of the stuff after
    };
  }, []);

  let jsx;
  if (loading) {
    jsx = <h2>Loading...</h2>;
  } else if (error != null) {
    jsx = <h2>Error: {status}</h2>;
  } else {
    jsx = JSON.stringify(users);
  }

  return (
    <div>
      <h1>Users:</h1>
      {jsx}
    </div>
  );
}

export default App;
