
import './App.css';
import HeroCard from './components/HeroCard';
import Navbar from './components/Navbar';
import About from './components/About';
import Alert from './components/Alert';
import { useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from 'react-router-dom';

import ShoppingVariant from './components/ShoppingVariant';
import TextUtil from './components/TextUtil';

function App() {
  const [alert, setAlert] = useState(null);
    const showAlert = (message, type) => {
      setAlert({
        msg: message,
        type: type
      })
      setTimeout(() => {
        setAlert(null);
      }, 1500);
    }
  return (
    <div className="App">
      <header className="App-header">
        <Router>
          <Navbar title="Cake Shop" />
          <div className='container'>
            <Routes>
              <Route
                path="/"
                element={
                  <>
                    <HeroCard />
                    <ShoppingVariant />
                  </>
                }
              />
              <Route path="/about" element={<><About /> <p></p> <Alert alert={alert} /> <TextUtil showAlert={showAlert} /></>} />
            </Routes>
          </div>
        </Router>
      </header>
    </div>
  );
}

export default App;