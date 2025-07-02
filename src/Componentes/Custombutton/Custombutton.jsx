export const Custombutton = ({ texto, unaFuncion }) => {
  const styles = {
    backgroundColor: "blue",
    color: "white",
    padding: "12px 10px",
    border: "none",
    borderRadius: "5px"
  };

  return (
    <button style={styles} onClick={unaFuncion}>
      {texto}
    </button>
  );
};
