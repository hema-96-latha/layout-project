// import { createFileRoute, useNavigate } from "@tanstack/react-router";
// import { useState } from "react";

// export const Route = createFileRoute("/login")({
//   component: Login,
// });

// function Login() {
//   const navigate = useNavigate({ from: "/login" });

//   const [email, setEmail] = useState("shaikameerbashas43@gmail.com");
//   const [password, setPassword] = useState("@ameerhema");

//   const handleLogin = (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!email || !password) {
//       alert("Enter email and password");
//       return;
//     }

//     // Navigate to profile
//     navigate({ to: "/profile" });
//   };

//   return (
//     <div style={{ padding: "40px", textAlign: "center" }}>
//       <h1>Login Page</h1>

//       <form onSubmit={handleLogin}>
//         <input
//           type="email"
//           placeholder="Enter Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />
//         <br /><br />

//         <input
//           type="password"
//           placeholder="Enter Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />
//         <br /><br />

//         <button type="submit">Login</button>
//       </form>
//     </div>
//   );
// }

// import { createFileRoute } from "@tanstack/react-router";
// import { useState } from "react";
// import { Link } from "@tanstack/react-router";

// export const Route = createFileRoute("/login")({
//   component: Login,
// });

// function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   const handleLogin = (e: React.FormEvent) => {
//     e.preventDefault();

//     if (email && password) {
//       setIsLoggedIn(true);
//     } else {
//       alert("Enter email & password");
//     }
//   };

//   // If login success → directly show link to profile
//   if (isLoggedIn) {
//     return (
//       <div style={{ padding: "40px", textAlign: "center" }}>
//         <h2>Login Success ✅</h2>
//         <Link to="/profile">Go to Profile</Link>
//       </div>
//     );
//   }

//   return (
//     <div style={{ padding: "40px", textAlign: "center" }}>
//       <h1>Login Page</h1>

//       <form onSubmit={handleLogin}>
//         <input
//           type="email"
//           placeholder="Enter Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />
//         <br /><br />

//         <input
//           type="password"
//           placeholder="Enter Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />
//         <br /><br />

//         <button type="submit">Login</button>
//       </form>
//     </div>
//   );
// }


// import { createFileRoute, useNavigate } from "@tanstack/react-router";
// import { useState } from "react";

// export const Route = createFileRoute("/login")({
//   component: Login,
// });

// function Login() {
//   const navigate = useNavigate({ from: "/login" });

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = (e: React.FormEvent) => {
//     e.preventDefault(); // important

//     if (!email || !password) {
//       alert("Please enter email and password");
//       return;
//     }

//     // Direct navigation
//     navigate({ to: "/profile" });
//   };

//   return (
//     <div style={{ padding: "40px", textAlign: "center" }}>
//       <h1>Login Page</h1>

//       <form onSubmit={handleLogin}>
//         <input
//           type="email"
//           placeholder="Enter Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />
//         <br /><br />

//         <input
//           type="password"
//           placeholder="Enter Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />
//         <br /><br />

//         <button type="submit">Login</button>
//       </form>
//     </div>
//   );
// }

// import { createFileRoute, Link } from "@tanstack/react-router";
// import { useState } from "react";

// export const Route = createFileRoute("/login")({
//   component: Login,
// });

// function Login() {
//   //const navigate = useNavigate();
//   const [email, setEmail] = useState("hema@gmail.com");
//   const [password, setPassword] = useState("1234");

//   const handleLogin = (e: React.FormEvent) => {
//     e.preventDefault();
    
//     // Debugging kosam (F12 nokki chudandi)
//     console.log("Entering Login Logic...");

//     if (email === "hema@gmail.com" && password === "1234") {
//       console.log("Success! Navigating to profile...");
//       // Ikkada navigate force chesthunnam
//     } else {
//       alert("Invalid credentials! Try: hema@gmail.com / 1234");
//     }
//   };

//   return (
//     <div style={{ padding: "50px", textAlign: "center" }}>
//       <h2>Login Page</h2>
//       <form onSubmit={handleLogin}>
//         <input 
//           placeholder="Email" 
//           value={email} 
//           onChange={(e) => setEmail(e.target.value)} 
//           style={{ padding: "8px", margin: "5px" }}
//         />
//         <br />
//         <input 
//           type="password" 
//           placeholder="Password" 
//           value={password} 
//           onChange={(e) => setPassword(e.target.value)} 
//           style={{ padding: "8px", margin: "5px" }}
//         />
//         <br />
      
//       </form>
//       <div>
//       <Link to="/profile">
//               <button>Login</button>
//             </Link>
//             </div>
//     </div>
    
//   );
// }


import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/login")({
  component: Login,
});

function Login() {
 // const navigate = useNavigate();
  const [email, setEmail] = useState("hema@gmail.com");
  const [password, setPassword] = useState("1234");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (email === "hema@gmail.com" && password === "1234") {
      //navigate({ to: "/profile" });
      // refresh page so navbar updates (simple way)
     console.log("Success! Navigating to profile...");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h2>Login Page</h2>
      <form onSubmit={handleLogin}>
        <input 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          style={{ padding: "8px", margin: "5px" }}
        />
        <br />
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          style={{ padding: "8px", margin: "5px" }}
        />
        <br />
      
      </form>
      <div>
      <Link to="/profile">
              <button>Login</button>
            </Link>
            </div>
    </div>
    
    
  );
}
