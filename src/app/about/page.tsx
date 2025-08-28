
"use client"
import Button from "../shared-components/Button/index"; 
import Values from "./components";

const About: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">About Us</h1>
      <Button
        buttonText="Click me"
        variant="primary"
        onClickHandler={() => alert('Click was successful')}
      />
      <Values/>
    </div>
  );
};

export default About;