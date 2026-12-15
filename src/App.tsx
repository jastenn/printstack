import "./App.css";
import { Button } from "@/components/ui/button";
import Layout from "./layout";

function App() {
  return (    
    <Layout>
      <div className="flex min-h-svh flex-col items-center justify-center">
          <Button>Click me</Button>
      </div>
    </Layout>
  );
}

export default App;
