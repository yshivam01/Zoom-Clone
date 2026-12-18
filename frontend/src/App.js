
import './App.css';
import{BrowserRouter as  Router,Routes , Route} from 'react-router-dom';
import Landingpage from './pages/Landingpage';
 import Authenticaution from './pages/authenticaution';
 import {AuthProvider} from './contexts/AuthContext';
 import VideoMeetComponent from './pages/VideoMeet';
import HomeComponent from './pages/home';
import History from './pages/history';
function App() {
  return (
    <div className="App">
    
      <Router>
<AuthProvider>
  
    <Routes>
      <Route path='/' element={<Landingpage/>}></Route>

      <Route path='/auth' element={<Authenticaution/>} ></Route>
        <Route path='/home's element={<HomeComponent />} />
            <Route path='/history' element={<History />} />
            <Route path='/:url' element={<VideoMeetComponent />} />
    </Routes>

</AuthProvider>
   </Router>
   
   </div>
  );
}

export default App;
