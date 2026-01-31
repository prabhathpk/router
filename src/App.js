import './App.css';
import { BrowserRouter } from 'react-router-dom';
import Container from './Container';
import User from './User';

function App() {
  return (
    <BrowserRouter>
      <User>
        <Container />
      </User>
    </BrowserRouter>
  );
}

export default App;
