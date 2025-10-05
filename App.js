import logo from './logo.svg';
import './App.css';
import StateMgm from './StateMgm';
import TernaryOperator from './TernaryOperator';
import ClickEvent from './ClickEvent';
import FormEventsExample from './React_Form_Events/FormEventsExample';
import SampleArray from './SampleArray';
import SampleArray1 from './SampleArray1';

function App() {
  return (
    <div className="App">
      <h2>Welcome to React</h2>
      <StateMgm/>
      <TernaryOperator/>
      <ClickEvent/>
      <FormEventsExample/>
      <SampleArray/>
      <SampleArray1/>
    </div>
  );
}

export default App;
