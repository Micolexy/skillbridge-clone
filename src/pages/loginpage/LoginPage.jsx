import "./LoginPage.css";
import { Header } from "../../components/header/Header";

export function LoginPage() {
  return (
    <div>
      <Header />
      <div className="login-page">
        <div className="tmonies-login">
          <div className="tmonies-cont">
            <h3>Students Testimonals</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur. Tempus tincidunt etiam
              eget elit id imperdiet et. Cras eu sit dignissim lorem nibh et. Ac
              cum eget habitasse in velit fringilla feugiat senectus in.
            </p>
            <div className="story-cont">
              <div className="story">
                <p>
                  The web design course provided a solid foundation for me. The
                  instructors were knowledgeable and supportive, and the
                  interactive learning environment was engaging. I highly
                  recommend it!
                </p>
              </div>
              <div className="person">
                <div className="name-icon">
                    <img src="" alt="" />
                    <span>Sarah L</span>
                </div>
                <div className="full-story">
                    <button>Read Full Story</button>
                </div>
              </div>
            </div>
          </div>
          <div className="login-cont"></div>
        </div>
      </div>
    </div>
  );
}
