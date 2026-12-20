// import logo from './logo.svg';

import './App.css';
// import { SimpleComponent } from './Components/SimpleComponent';
import Student from './Student';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//        <SimpleComponent authorName = {"Vanshika Goyal"}></SimpleComponent>
//        <SimpleComponent authorName = {"Vamika"}></SimpleComponent>
//        <SimpleComponent authorName = {"Vamika Goyal"}></SimpleComponent>
//       </header>
//     </div>
//   );
// }

function App() {
  return (
    <div>
      <h1>Student Dashboard</h1>
      <Student></Student>
    </div>
  );
}

export default App;
