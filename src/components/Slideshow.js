// import { useState, useEffect } from "react";
// import food1 from "../assets/food1.jpg";
// import food2 from "../assets/food2.jpg";
// import food3 from "../assets/food3.jpg";

// const images = [food1, food2, food3];

// const Slideshow = () => {
//   const [index, setIndex] = useState(0);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setIndex((prev) => (prev + 1) % images.length);
//     }, 2000);

//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <div className="slideshow">
//       <img src={images[index]} alt="Food" />
//     </div>
//   );
// };

// export default Slideshow;
import { useState, useEffect } from "react";
import food1 from "../assets/food1.jpg";
import food2 from "../assets/food2.jpg";
import food3 from "../assets/food3.jpg";

const images = [food1, food2, food3];

const Slideshow = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="slideshow-container">
      <img
        src={images[index]}
        alt="Food"
        className="slideshow-image fade"
      />
    </div>
  );
};

export default Slideshow;
