// import { createFileRoute, useNavigate } from "@tanstack/react-router";

// export const Route = createFileRoute("/profile")({
//   component: Profile,
// });

// function Profile() {
//   const navigate = useNavigate({ from: "/profile" });

//   return (
//     <div style={{ padding: "40px", textAlign: "center" }}>
//       <h1>My Profile 👩‍💻</h1>

//       <img
//         src="https://via.placeholder.com/150"
//         alt="Profile"
//         style={{ borderRadius: "50%" }}
//       />

//       <br /><br />

//       <button onClick={() => navigate({ to: "/about" })}>
//         View More
//       </button>
//     </div>
//   );
// }

import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/profile")({
  component: Profile,
});

function Profile() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>My Profile </h1>

      <img
        src="public/my-profile.jpg" 
              alt="User" 
              style={{ width: "50%", height: "50%", objectFit: "cover" }} 
              onError={(e) => { (e.target as HTMLImageElement).src = "https://via.placeholder.com/40"; }}
      />

      <br /><br />

      <Link to="/about">
        <button>View More</button>
      </Link>
    </div>
  );
}
