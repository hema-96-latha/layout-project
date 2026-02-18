// import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
// import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
// import { TanStackDevtools } from '@tanstack/react-devtools'

// import Header from '../components/Header'

// import appCss from '../styles.css?url'

// export const Route = createRootRoute({
//   head: () => ({
//     meta: [
//       {
//         charSet: 'utf-8',
//       },
//       {
//         name: 'viewport',
//         content: 'width=device-width, initial-scale=1',
//       },
//       {
//         title: 'TanStack Start Starter',
//       },
//     ],
//     links: [
//       {
//         rel: 'stylesheet',
//         href: appCss,
//       },
//     ],
//   }),
//   shellComponent: RootDocument,
// })

// function RootDocument({ children }: { children: React.ReactNode }) {
//   return (
//     <html lang="en">
//       <head>
//         <HeadContent />
//       </head>
//       <body>
//         <Header />
//         {children}
//         <TanStackDevtools
//           config={{
//             position: 'bottom-right',
//           }}
//           plugins={[
//             {
//               name: 'Tanstack Router',
//               render: <TanStackRouterDevtoolsPanel />,
//             },
//           ]}
//         />
//         <Scripts />
//       </body>
//     </html>
//   )
// }

// import { Outlet, createRootRoute, Link } from "@tanstack/react-router";

// export const Route = createRootRoute({
//   component: RootComponent,
// });

// function RootComponent() {
//   return (
//     <div>
//       <nav style={{ padding: "20px", background: "#eee" }}>
//        <Link to="/">Home</Link> |{" "}
//           <Link to="/login">Login</Link> |{" "}
//         <Link to="/profile">Profile</Link> |{" "}
//         <Link to="/about">About</Link>
//       </nav>

//       <Outlet />
//     </div>
//   );
// }

// import { Outlet, createRootRoute, Link } from "@tanstack/react-router";

// export const Route = createRootRoute({
//   component: RootComponent,
// });

// function RootComponent() {
//   return (
//     <div>
//       {/* Navigation Bar */}
//       <nav style={{ 
//         display: "flex", 
//         justifyContent: "space-between", 
//         alignItems: "center",
//         padding: "10px 30px", 
//         background: "#f8f9fa", 
//         borderBottom: "1px solid #ddd" 
//       }}>
        
//         {/* Left Side: All Text Links */}
//         <div style={{ display: "flex", gap: "15px" }}>
//           <Link to="/" style={{ textDecoration: "none", color: "blue" }}>Home</Link> |{" "}
//           <Link to="/login" style={{ textDecoration: "none", color: "blue" }}>Login</Link> |{" "}
//           <Link to="/profile" style={{ textDecoration: "none", color: "blue" }}>Profile</Link> |{" "}
//           <Link to="/about" style={{ textDecoration: "none", color: "blue" }}>About</Link>
//         </div>

//         {/* Right Side: Just the Profile Logo */}
//         <Link to="/profile">
//           <div style={{ 
//             width: "40px", 
//             height: "40px", 
//             borderRadius: "50%", 
//             backgroundColor: "#ccc", 
//             overflow: "hidden",
//             border: "2px solid #007bff",
//             display: "flex",
//             alignItems: "center",
//             justifyContent: "center"
//           }}>
//             {/* User Image or Icon */}
//             <img 
//               src="public/my-profile.jpg" 
//               alt="User" 
//               style={{ width: "100%", height: "100%", objectFit: "cover" }} 
//               onError={(e) => { (e.target as HTMLImageElement).src = "https://via.placeholder.com/40"; }}
//             />
//           </div>
//         </Link>
//       </nav>

//       <Outlet />
//     </div>
//   );
// }

// import { Outlet, createRootRoute, Link, useNavigate } from "@tanstack/react-router";
// import { useState } from "react";

// export const Route = createRootRoute({
//   component: RootComponent,
// });

// function RootComponent() {
//   const navigate = useNavigate();
//   const [isOpen, setIsOpen] = useState(false);

//   const handleLogout = () => {
//     setIsOpen(false);
//     console.log("Logging out... redirecting to home");
//     navigate({ to: "/" }); // Home page ki pampisthundhi
//   };

//   return (
//     <div>
//       {/* Navigation Bar */}
//       <nav style={{ 
//         display: "flex", 
//         justifyContent: "space-between", 
//         alignItems: "center",
//         padding: "10px 40px", 
//         background: "#333", 
//         color: "white",
//         position: "relative"
//       }}>
//         <div style={{ display: "flex", gap: "15px" }}>
          
//           <Link to="/login" style={{ color: "white", textDecoration: "none" }}>Login</Link>
//           <Link to="/profile" style={{ color: "white", textDecoration: "none" }}>Profile</Link>
//           <Link to="/about" style={{ color: "white", textDecoration: "none" }}>About</Link>
//         </div>

//         {/* User Logo Section */}
//         <div style={{ position: "relative" }}>
//           <div 
//             onClick={() => {
//               console.log("Logo clicked!"); // Menu open avthundo ledho console lo chudachu
//               setIsOpen(!isOpen);
//             }}
//             style={{ 
//               width: "40px", 
//               height: "40px", 
//               borderRadius: "50%", 
//               backgroundColor: "orange", // Image rakapothe orange circle kanipisthundhi
//               cursor: "pointer",
//               display: "flex",
//               alignItems: "center",
//               justifyContent: "center",
//               fontWeight: "bold",
//               overflow: "hidden",
//               border: "2px solid white"
//             }}
//           >
//             {/* Image unte image, lekapothe 'U' ani vasthundhi */}
//             <img 
//               src="/my-profile.jpg" 
//               alt="U" 
//               style={{ width: "100%", height: "100%", objectFit: "cover" }}
//               onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
//             />
//           </div>

//           {/* Logout Dropdown - Pakka kanipisthundhi ippudu */}
//           {isOpen && (
//             <div style={{
//               position: "absolute",
//               right: "0",
//               top: "50px",
//               background: "white",
//               padding: "10px",
//               borderRadius: "8px",
//               boxShadow: "0px 10px 20px rgba(0,0,0,0.3)",
//               zIndex: 1000,
//               minWidth: "120px"
//             }}>
//               <button 
//                 onClick={handleLogout}
//                 style={{
//                   width: "100%",
//                   padding: "8px",
//                   cursor: "pointer",
//                   backgroundColor: "#ff4d4d",
//                   color: "white",
//                   border: "none",
//                   borderRadius: "4px",
//                   fontWeight: "bold"
//                 }}
//               >
//                 Logout 🚪
//               </button>
//             </div>
//           )}
//         </div>
//       </nav>

//       {/* Main Page Content */}
//       <div style={{ padding: "20px" }}>
//         <Outlet />
//       </div>
//     </div>
//   );
// }


// import { Outlet, createRootRoute, Link, useNavigate } from "@tanstack/react-router";
// import { useState } from "react";

// export const Route = createRootRoute({
//   component: RootComponent,
// });

// function RootComponent() {
//   const navigate = useNavigate();
//   const [isOpen, setIsOpen] = useState(false);

//   const handleLogout = () => {
//     setIsOpen(false);
    
//     navigate({ to: "/login" }); // logout ayyaka login page ki velthundi
//   };

//   function RootComponent() {
//   const navigate = useNavigate();
//   const [showLogout, setshowLogout] = useState(false);

//   const handleLogout = () => {
//     setshowLogout(false);
    
//     navigate({ to: "/login" }); // logout ayyaka login page ki velthundi
//   };
// }

//   return (
//     <div>
//       <nav style={{
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center",
//         padding: "10px 40px",
//         background: "#333",
//         color: "white",
//         position: "relative"
//       }}>
        
//         {/* Left Side: Only Profile and About */}
//         <div style={{ display: "flex", gap: "20px" }}>
//           <Link to="/profile" style={{ color: "white", textDecoration: "none" }}>Profile</Link>
//           <Link to="/about" style={{ color: "white", textDecoration: "none" }}>About</Link>
//         </div>

//         {/* Right Side: Logo with Logout Dropdown */}
//         <div style={{ position: "relative" }}>
//           <div 
//             onClick={() => setIsOpen(!isOpen)}
//             style={{ width: "40px", height: "40px", borderRadius: "50%", cursor: "pointer", border: "2px solid white", overflow: "hidden", backgroundColor: "gray" }}
//           >
//             <div
//             onClick={() => setshowLogout(!showLogout)}>
//             </div>
//             <img 
//               src="/my-profile.jpg" 
//               alt="User" 
//               style={{ width: "100%", height: "100%", objectFit: "cover" }}
//               onError={(e) => { (e.target as HTMLImageElement).src = "https://via.placeholder.com/40"; }}
//             />
//           </div>

//           {showLogout && (
//             <div style={{ position: "absolute", right: 0, top: "50px", background: "white", padding: "10px", borderRadius: "5px", boxShadow: "0px 4px 10px rgba(0,0,0,0.3)", zIndex: 100 }}>
//               <button onClick={handleLogout} style={{ color: "red", border: "none", background: "none", cursor: "pointer", fontWeight: "bold" }}>
//                 Logout
//               </button>
//             </div>
//           )}
//         </div>
//       </nav>
//       <Outlet />
//     </div>
//   );
// }

import { Outlet, createRootRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  const navigate = useNavigate();
  const [showLogout, setShowLogout] = useState(false); // Logout menu chupinchadaniki state

  const handleLogout = () => {
    setShowLogout(false); // Menu close chesthunnam
    navigate({ to: "/login" }); // Logout ayyaka login page ki navigate chesthunnam
  };

  return (
    <div>
      {/* Navigation Bar */}
      <nav style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center",
        padding: "10px 40px", 
        background: "#333", 
        color: "white",
        position: "relative" 
      }}>
        
        {/* Left Side: Profile & About Links */}
        <div style={{ display: "flex", gap: "20px" }}>
          <Link to="/profile" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>
            Profile
          </Link>
          <Link to="/about" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>
            About
          </Link>
        </div>

        {/* Right Side: Logo with Click functionality */}
        <div style={{ position: "relative" }}>
          <div 
            onClick={() => setShowLogout(!showLogout)} // Logo click chesthe menu toggle avthundi
            style={{ 
              width: "40px", 
              height: "40px", 
              borderRadius: "50%", 
              overflow: "hidden", 
              cursor: "pointer",
              border: "2px solid #007bff",
              backgroundColor: "#fff" 
            }}
          >
            <img 
              src="/my-profile.jpg" 
              alt="User" 
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              onError={(e) => { (e.target as HTMLImageElement).src = "https://via.placeholder.com/40"; }}
            />
          </div>

          {/* Logout Dropdown Menu */}
          {showLogout && (
            <div style={{
              position: "absolute",
              right: 0,
              top: "50px",
              background: "white",
              border: "1px solid #ccc",
              borderRadius: "4px",
              boxShadow: "0px 4px 8px rgba(0,0,0,0.2)",
              zIndex: 100,
              minWidth: "100px"
            }}>
              <button 
                onClick={handleLogout}
                style={{
                  width: "100%",
                  padding: "10px",
                  border: "none",
                  background: "none",
                  color: "red",
                  fontWeight: "bold",
                  cursor: "pointer",
                  textAlign: "center"
                }}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content Area */}
      <div style={{ padding: "20px" }}>
        <Outlet />
      </div>
    </div>
  );
}