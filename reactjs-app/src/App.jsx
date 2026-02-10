import './App.css';

import Course from './Course/Course';

import html from './assets/html.png';
import css from './assets/css.png';
import js from './assets/js.png';

function App() {
  return (
    <>
      <Course
        name="HTML Full Course"
        price="$199"
        image={html}
        rating={6}
        show={true}
  />

      <Course
        name="CSS"
        price="$200"
        image={css}
        rating={6}
        show={true}
      />

      <Course
        name="Technology"
        price="$299"
        image={js}
        rating={6}
        show={true}
      />
    </>
  );
}

export default App;

