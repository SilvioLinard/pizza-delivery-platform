
import Header from './header';
import AppRoutes from './routes';
import { BrowserRouter } from 'react-router-dom';

import './App.css';

function App() {
  return (
   <BrowserRouter>
      <Header/>
   <AppRoutes/>
   </BrowserRouter>
  );
}

export default App;
