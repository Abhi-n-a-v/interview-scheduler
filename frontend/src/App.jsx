import { BrowserRouter,Routes,Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Candidates from "./pages/Candidates";
import Interviews from "./pages/Interviews";

function App(){
  return(
    <BrowserRouter>
      <Routes>
          <Route path="/" element={<Dashboard/>}/>
          <Route path="/candidates" element={<Candidates/>}/>
          <Route path="/interviews" element={<Interviews/>}/>
          
      </Routes>
    </BrowserRouter>
  );
}

export default App;