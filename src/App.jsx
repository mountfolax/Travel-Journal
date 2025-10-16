import './App.css'
import Header from './components/header'
import Entry from './components/entry'
import data from '../data';

function App() {
  
    const loops = data.map((element, index) => {
      return (
        <Entry
          key = {index}
          elements={element}
        />
      );
    })


   
  return (
    <>
      <Header />
      <main>
        {loops}
      </main>
    </>
  );
}

export default App
