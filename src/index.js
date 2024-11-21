import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import {
  BrowserRouter,
  NavLink,
  Route,
  Routes,
  useParams,
} from "react-router-dom";
import "./index.css";
import reportWebVitals from "./reportWebVitals";

const root = ReactDOM.createRoot(document.getElementById("root"));

const Home = () => {
  const [posts, setPosts] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((data) => data.json())
      .then((data) => setPosts(data));
  }, []);

  if (posts === null) return <div>Data is fetching...</div>;

  // console.log(posts);

  return (
    <div>
      {posts &&
        posts.map((post) => (
          <NavLink
            key={post.id}
            to={`/user/${post.id}`}
            style={{ display: "block", margin: "10px" }}
          >
            {post.title}
          </NavLink>
        ))}
    </div>
  );
};

const About = () => {
  return (
    <div>
      <h1>About Page</h1>
    </div>
  );
};

const Settings = () => {
  return (
    <div>
      <h1>Setting Page</h1>
    </div>
  );
};
const Profile = () => {
  return (
    <div>
      <h1>Profile Page</h1>
    </div>
  );
};

const SayUser = () => {
  const [user, setUser] = useState(null);
  const params = useParams();
  // console.log(params);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${params.userId}`)
      .then((data) => data.json())
      .then((data) => setUser(data));
  }, []);

  if (user === null)
    return <div style={{ textAlign: "center" }}>Data is fetching...</div>;

  console.log(user);

  return (
    <div>
      <h1>{user.title}</h1>
      <p>{user.body}</p>
    </div>
  );
};

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="account">
          <Route path="profile" element={<Profile />} />
          <Route path="setting" element={<Settings />} />
        </Route>
        <Route path="/user/:userId" element={<SayUser />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
