import { useEffect, useState } from "react";
import Alert from "../components/Alert";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState<any>(null);

  const alertMessage = {
    message: "Drag a few skills into place.",
  };

  useEffect(() => {
    if (document?.body) {
      document.body.classList.add("home");
    }

    const isHomePage = location.pathname === "/";
    if (isHomePage) {
      document.title = "Personal Portfolio Website - Marcus Lebanon Elioma";
    }

    return () => {
      if (document?.body) {
        document.body.classList.remove("home");
      }
    };
  }, []);

  // Simulate data fetching
  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setUserData({
        headline:
          "Software Developer & Engineer",
        description:
          "Marcus Lebanon Elioma is a software developer and mechanical engineering graduate specializing in web and mobile applications, workflow automation, and CAD design. Experienced with React, Laravel, Flutter, and SolidWorks, with a strong record of analytical problem-solving and delivering practical, user-focused solutions.",
        image:
          "https://res.cloudinary.com/xqjwb1sa/image/upload/v1783113128/IMG_7382_wykuka.jpg",
      });
      setLoading(false);
    }, 450);

    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <>
      {
        loading ? 
        (
        <div className="spotlight">
        <div className="row">
          <div className="col">
            <div className="home-text">
              <h2 className="text-secondary">
                <Skeleton width={400} /> 
              </h2>
              <p>
                <Skeleton count={3} />
              </p>
            </div>
          </div>
          <div className="col">
            <div className="">
              <Skeleton height={400} width={250} />
            </div>
          </div>
        </div>
        </div>

        )
        :
      (
        <>
        <Alert message={alertMessage.message} />
        <div className="spotlight">
          <div className="row">
            <div className="col">
              <div className="home-text">
                <h2 className="text-secondary">
                  {userData.headline}
                </h2>
                <p>
                  {
                    userData.description
                  }
                </p>
              </div>
            </div>
            <div className="col">
              <div className="hero-img">
                  <img
                    className="home-img"
                    src={userData.image}
                    alt="Profile"
                  />
                
              </div>
            </div>
          </div>
        </div>
        </>
      )
      
    }
    </>
    

  );
};

export default Home;
