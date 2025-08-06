import "./Custombutton.css";

const Custombutton = ({ texto, unaFuncion }) => {
  return (
    <button className="custom-btn" onClick={unaFuncion}>
      {texto}
    </button>
  );
};

export default Custombutton;

