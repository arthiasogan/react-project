import PropTypes from "prop-Types";
// import HTML from "../assets/html.png";

function Course(props) {
  if (props.show === true) {
    return (
      <div className="card">
        <img src={props.image} alt={props.name} />
        <h3>{props.name}</h3>
        <p>{props.price}</p>
        <span>{props.rating}</span>
      </div>
    );
  } else {
    return <div className="card">Course is not available</div>;
  }
}

Course.propTypes = {
  name: PropTypes.string,
  price: PropTypes.string,
  image: PropTypes.string,
  rating: PropTypes.number,
  show: PropTypes.bool,
};

// Optional default props
// Course.defaultProps = {
//   name: "Code IO Course",
//   price: "$0",
//   rating: 5,
//   show: true,
// };

export default Course;
