
import Header from './header';
import AppRoutes from './routes';
import { BrowserRouter } from 'react-router-dom';
import Footer from './footer';

import './App.css';

function App() {
  return (
   <BrowserRouter>
      <Header/>
   <AppRoutes/>
    <Footer/>

   </BrowserRouter>
  );
}

export default App;
