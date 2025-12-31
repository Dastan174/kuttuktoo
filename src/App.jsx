import "./App.css";
import TypingFeather from "./components/typewritter/Typewritter";
const App = () => {
  return (
    <div className="page">
      {/* <div className="img1"> */}
      <img className="img1" src="/newyear.png" alt="open" loading="lazy" />
      {/* </div> */}
      <TypingFeather />
    </div>
  );
};

export default App;
