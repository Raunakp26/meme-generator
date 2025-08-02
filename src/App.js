import {Routes,Route} from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './pages/home';
import EditPage  from './pages/edit';
import './App.css';

function App() {
  return (
    <div className="App">
     <h1>Image Genrator</h1>
     <Routes>
      <Route path="/" element={<Home/>}></Route>
       <Route path="/edit" element={<EditPage/>}></Route>
     </Routes>
    </div>
  );
}

export default App;
