
import Header from "./components/Header";
import EventCard from "./components/EventCard";
import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const university = "University of Prishtina";
  const numberOfEvents = 6;

  const [counter, setCounter] = useState(0);
  const [likes, setLikes] = useState(0);

  const [search, setSearch] = useState("");
  const [name, setName] = useState("");

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        setPosts(data);
      })
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const events = [
    { id: 1, name: "Web Development Workshop" },
    { id: 2, name: "Programming Club Meeting" },
    { id: 3, name: "Career day" }
  ];

  const isLoggedin = true;

  function handleSubmit(e) {
    e.preventDefault();

    alert(`Hello ${name}`);
    setName("");
  }

  return (
    <>
      <Header />

      <img src="./assets/hero.png" alt="Hero image" />

      <p>{university}</p>
      <p>Number of events: {numberOfEvents}</p>

      <div>
        <h2>Counter: {counter}</h2>
        <button onClick={() => setCounter(counter + 1)}>Add</button>
      </div>

      <div>
        <h2>Likes: {likes}</h2>
        <button onClick={() => setLikes(likes + 1)}>Like</button>
      </div>

      <div>
        {events.map((event) => (
          <p key={event.id}>{event.name}</p>
        ))}
      </div>

      <div>
        {isLoggedin && <h2>Welcome back</h2>}

        {isLoggedin ? (
          <p>You are logged in</p>
        ) : (
          <p>Please log in</p>
        )}
      </div>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          placeholder="Type your name..."
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>

      <div>
        <h2>Search Posts</h2>

        <input
          type="text"
          value={search}
          placeholder="Search here..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <h2>Posts</h2>

        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          posts.slice(0, 10)
            .filter((post) =>
              post.title.toLowerCase().includes(search.toLowerCase())
            )
            .map((post) => (
              <div key={post.id}>
                <h3>{post.title}</h3>
                <p>{post.body}</p>
              </div>
            ))
        )}
      </div>

      <EventCard
        name="Web Development Workshop"
        date="December 7"
        description="Learn modern web development"
      />

      <EventCard
        name="Career Day"
        date="December 10"
        description="Learn more about new jobs"
      />

      <EventCard
        name="Programming Club Meeting"
        date="December 20"
        description="Discuss about programming"
      />

    </>
  );
}

export default App;
