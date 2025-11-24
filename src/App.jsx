import { Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Header/Navbar'
import Footer from './components/layout/foodter/Footer'
import Banner from './components/layout/Header/Banner'
import Section1 from './components/layout/body/Section1'
import Section2 from './components/layout/body/Section2'
import Section3 from './components/layout/body/Section3'
import Section4 from './components/layout/body/Section4'
import AICallbot from './components/pages/AI_Callbot/AICallbot'
import OMICXAI from './components/pages/QCAI/OMICXAI'
import Crm from './components/pages/CRM/Crm'
import Rpa from './components/pages/RPA/Rpa'
import AnalystQC from './components/pages/QCCAI/AnalystQC'
import Introduce  from './components/pages/introduce/Introduce'
import Rpahcc from './components/pages/RPA/Rpahcc'
import Contact from './components/pages/Contact/Contact'
import Datalebling from './components/pages/datalebeling/Datalabeling'
import TelephoneIcon from './components/common/TelephoneIcon'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'swiper/css';
import 'swiper/css/pagination';


function App() {
  return (
    <div className="App">
      <Navbar /> {/* dùng chung */}
      <Routes>
        {/* Trang chủ */}
        <Route
          path="/"
          element={
            <>
              <Banner />
              <Section1 />
              <Section2 />
              <Section3 />
              <Section4 />
              <TelephoneIcon />
            </>
          }
        />
        {/* Trang AI Callbot */}
       
        <Route path="/aicallbot" element={<AICallbot />} />
        <Route path="/omicxai" element={<OMICXAI />} />
        <Route path="/analystqc" element={<AnalystQC />} />
        <Route path="/Crm" element={<Crm />} />
        <Route path="/Rpa" element={<Rpa />} />
        <Route path="/Introduce" element= {<Introduce />} />
        <Route path="/Rpahcc" element= {<Rpahcc />} />
        <Route path="/contact" element= {<Contact />} />
        <Route path='/datalabeling' element = {<Datalebling />} />

      </Routes>
      <Footer /> {/* dùng chung */}
    </div>
  )
}

export default App
