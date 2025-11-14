// import { Routes, Route } from "react-router-dom";
// import Navbar from "./components/Navbar";
// import Home from "./pages/Home";
// import About from "./pages/About";
// import Service from "./pages/Service";
// import Blog from "./pages/Blog";
// import Contact from "./pages/Contact";
// import { useBlog } from "./context/BlogContext";

// export default function App() {
//   const { canAccessBlog } = useBlog();

//   return (
//     <>
//       <Navbar />
//       <div className="container">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/service" element={<Service />} />
//           <Route
//             path="/blog"
//             element={canAccessBlog ? <Blog /> : <div></div>} // stays blank if locked
//           />
//           <Route path="/contact" element={<Contact />} />
//         </Routes>
//       </div>
//     </>
//   );
// }
// import React, { useEffect, useState } from "react";

// export default function App() {
//   const [users, setUsers] = useState([]);  // state to store data
//   const [loading, setLoading] = useState(true); // state to show loading message

//   useEffect(() => {
//     // Using Fetch API with Promise
//     fetch("https://jsonplaceholder.typicode.com/users") // Fake API for demo
//       .then((response) => {
//         // First promise: convert response to JSON
//         return response.json();
//       })
//       .then((data) => {
//         // Second promise: use the data
//         setUsers(data);
//         setLoading(false);
//       })
//       .catch((error) => {
//         // Handle errors
//         console.error("Error fetching data:", error);
//         setLoading(false);
//       });
//   }, []);

//   if (loading) return <p>Loading...</p>;

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2> User List</h2>
//       <ul>
//         {users.map((user) => (
//           <li key={user.id}>
//             <strong>{user.name}</strong> – {user.email}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// import React, { useState } from "react";

// export default function Login() {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");

//   const handleLogin = (e) => {
//     e.preventDefault(); // stop page refresh

//     // Example API (replace this with your actual API link)
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then((response) => response.json())
//       .then((data) => {
//         // Check if username and password match (fake example)
//         const user = data.find(
//           (u) => u.username === username && password === "1234" // password check example
//         );

//         if (user) {
//           setMessage("✅ Login successful!");
//         } else {
//           setMessage("❌ Invalid username or password");
//         }
//       })
//       .catch((error) => {
//         console.error("Error fetching data:", error);
//         setMessage("⚠️ Something went wrong. Please try again later.");
//       });
//   };

//   return (
//     <div style={{ padding: "20px", maxWidth: "300px", margin: "auto" }}>
//       <h2>Login Form</h2>
//       <form onSubmit={handleLogin}>
//         <div>
//           <input
//             type="text"
//             placeholder="Username"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//             required
//           />
//         </div>
//         <div style={{ marginTop: "10px" }}>
//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />
//         </div>
//         <button style={{ marginTop: "15px" }} type="submit">
//           Login
//         </button>
//       </form>

//       {message && <p>{message}</p>}
//     </div>
//   );
// }

// import React, { useState } from "react";

// export default function Login() {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");

//   const handleLogin = (e) => {
//     e.preventDefault();

   
//     fetch("https://fakestoreapi.com/users")
//       .then((response) => response.json())
//       .then((data) => {
       
//         const user = data.find(
//           (u) => u.username === username && u.password === password
//         );

//         if (user) {
//           setMessage("✅ Login Successful! Welcome " + user.username);
//         } else {
//           setMessage("❌ Invalid Username or Password");//password m38rmF$
//         }
//       })
//       .catch((error) => {
//         console.error("Error fetching data:", error);
//         setMessage("⚠️ Something went wrong. Try again later.");
//       });
//   };

//   return (
//     <div style={{ padding: "20px", maxWidth: "320px", margin: "auto" }}>
//       <h2>Login</h2>
//       <form onSubmit={handleLogin}>
//         <input
//           type="text"
//           placeholder="Enter username"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//           required
//           style={{ display: "block", margin: "10px 0", width: "100%" }}
//         />
//         <input
//           type="password"
//           placeholder="Enter password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//           style={{ display: "block", margin: "10px 0", width: "100%" }}
//         />
//         <button type="submit" style={{ width: "100%", padding: "8px" }}>
//           Login
//         </button>
//       </form>

//       {message && <p>{message}</p>}
//     </div>
//   );
// }

// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Products from "./pages/Products";
// import ProductDetails from "./pages/ProductDetails";
// import Login from "./pages/Login";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/products" element={<Products />} />
//         <Route path="/products/:id" element={<ProductDetails />} />
//         <Route path="/login" element={<Login />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import ProductList from "./components/ProductList";
// import ProductDetails from "./components/ProductDetails";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<ProductList />} />
//         <Route path="/product/:id" element={<ProductDetails />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }
// import Counter from "./components/Counter";

// export default function App() {
//   return <Counter />;
// }
// import TodoApp from "./components/TodoApp";

// export default function App() {
//   return <TodoApp />;
// }


import Table from './components/Table.jsx'
export default function App(){
  return(
    <div>
      <Table/>
    </div>
  )
}


// import React from "react";
// import ReactDOM from "react-dom/client";
// import App from "./App";
// import "bootstrap/dist/css/bootstrap.min.css";
// import { ThemeProvider } from "./context/ThemeContext";

// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(
//   <ThemeProvider>
//     <App />
//   </ThemeProvider>
// );
