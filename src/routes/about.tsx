// import { createFileRoute } from "@tanstack/react-router";

// export const Route = createFileRoute("/about")({
//   component: About,
// });

// function About() {
//   return (
//     <div style={{ padding: "40px", textAlign: "center" }}>
//       <h1>About Page 📄</h1>
//       <p>This is about section</p>
//     </div>
//   );
// }

import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  component: About,
});

function About() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>About Page 📄</h1>
      <p>Madhava Pokuru</p>
       <p> Sarada</p>
        <p>Sowjanya</p>
        <p>Hemalatha</p>
        <p>Jayasri
      </p>
    </div>
  );
}
