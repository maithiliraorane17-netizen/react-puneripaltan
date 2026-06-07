import { Routes,Route,useLocation } from "react-router-dom"
 import Footer from "./components/footer/Footer"
import Header from "./components/header/Header"
 import Hero from "./components/pages/Hero/Hero"
import { useEffect } from "react";
 import AOS from "aos";
 import "aos/dist/aos.css";
 import Players from "./components/pages/Players/Players";

 import PlayersBanner from "./components/pages/Players/PlayerBanner";
 import SinglePlayer from "./components/pages/Players/SinglePlayer";
import PaltanWorld from "./components/pages/PaltanWorld/PaltanWorld";
import SeasonGalleryPage from "./components/pages/PaltanWorld/Season/SeasonList";
import SingleGallery from "./components/pages/PaltanWorld/Season/SingleGallery";
import TvList from "./components/pages/PaltanWorld/PuneriTv/TvList";
import SingleTv from "./components/pages/PaltanWorld/PuneriTv/SingleTv";



function App() {
  const location =useLocation();
  const current = location.pathname;

  const showHeader =
  current === "/" ||
  current === "/hero" ||
  current === "/paltan-world" ||
  current.startsWith("/player") ||
  current.startsWith("/puneri-tv") ||
  current.startsWith("/gallery");
   useEffect(() => {
        AOS.init({
          duration: 1000, 
          once: true, 
          disable: false, 
        });
      }, []);

      const footerData = {
    year: "2025",
    teamName: "Puneri Paltan",
    logoUrl: "https://www.puneripaltan.com/dist/img/dl_logo.png",
    socialLinks: {
      facebook: "https://www.facebook.com/puneripaltan/",
      twitter: "https://twitter.com/PuneriPaltan",
      instagram: "https://instagram.com/puneripaltanofficial",
      youtube: "https://www.youtube.com/c/PuneriPaltan",
    },
  };

  return (
    <>
     {showHeader && <Header />}
     <Routes>
      <Route index element={<Hero/>}/>
      <Route path="/hero" element={<Hero/>}/>
       <Route path="/player" element={<PlayersBanner/>}/>
       <Route path="/player/:id" element={<SinglePlayer />} /> 
       <Route path="/paltan-world" element={<PaltanWorld/>}/>
      // <Route path="/gallery" element={<SeasonGalleryPage/>}/>
      // <Route path="/gallery/:id" element={<SingleGallery/>}/>
      // <Route path="/puneri-tv" element={<TvList/>}/>
      // <Route path="/puneri-tv/:id" element={<SingleTv/>}/>
         {/* <Route path="/*" element={<NotFound/>}/> */}
     
     </Routes>
     {showHeader && (
        <Footer
          year={footerData.year}
          teamName={footerData.teamName}
          logoUrl={footerData.logoUrl}
          socialLinks={footerData.socialLinks}
        />
      )}
    </>
  )
}

export default App;