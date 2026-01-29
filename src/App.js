import logo from './logo.svg';
import './App.css';
import Greet from './components/Greet';
import Welcome from './components/welcome';
import Hello from './components/hello';
import Message from './components/message';
import Counter from './components/counter';
import FunctionClick from './components/functionclick';
import ClassClick from './components/classClick';
import EventBinder from './components/EventBinder';
import ParentComponent from './components/parentComponent';
import UserGreeting from './components/userGreeting';
import NameList from './components/namelist';
import Stylesheet from './components/stylesheet';
import Inline from './components/inline';
import styles from './components/appstyles.module.css';
import './appstyles.css';
import Form from './components/form';
import FramentDemo from './components/FramentDemo';
import Table from './components/Table';
import PureCom from './components/PureCom';
import ParentCom from './components/ParentCom';

function App() {
  return (
    <div className="App">
     
     <RefsDemo />
     
     {/* <ParentCom />
     <FramentDemo />
     <Table />
     <Form /> */}
     
      {/* <h1 className="error">Error</h1>
      <h1 className={styles.success}>Success</h1>
      <Inline />
      <Stylesheet primary={false}/>
      <NameList />
      <UserGreeting />
      <ParentComponent />
      <ClassClick />
      <EventBinder />
      <FunctionClick />
      <Greet name="Bruce" heroname="Batman">
        <p>This is the children props</p>
      </Greet>
      <Greet name="Clark" heroname="Superman">
        <button>Click Me</button>
      </Greet>
      <Greet name="Diana" heroname="Wonder Woman" />
      <Welcome name="Bruce" heroname="Batman" />
      <Welcome name="Clark" heroname="Superman" />
      <Welcome name="Diana" heroname="Wonder Woman" />
      <Message />
      <Counter />
      <Hello />  */}
    </div>
  );
}

export default App;
