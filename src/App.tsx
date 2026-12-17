import "./App.css";
import Layout from "./layout";
import { PosPage } from "./pages/pos-page";

function App() {
  return (    
    <Layout user={{
      Avatar: "https://imgs.search.brave.com/rDE1pOmlwKU_fYJRF0qNZ6ZQEwcc7sGivmewSoOWaZU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWcu/bWFnbmlmaWMuY29t/L3ByZW1pdW0tdmVj/dG9yL2RlZmF1bHQt/YXZhdGFyLXByb2Zp/bGUtaWNvbi1ncmF5/LXBsYWNlaG9sZGVy/LXZlY3Rvci1pbGx1/c3RyYXRpb25fNTE0/MzQ0LTE0NzU5Lmpw/Zz9nYT1HQTEuMS42/NTgzODMwODQuMTc5/NzA1MzQ3MyZzZW10/PWFpc19oeWJyaWQm/dz03NDAmcT04MA",
      Email: "user@example.com",
      FirstName: "John",
      LastName: "Doe",
      Role: "Admin"
    }}>
      <PosPage />
    </Layout>
  );
}

export default App;
