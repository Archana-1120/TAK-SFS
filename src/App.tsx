import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import PrivacyPolicy from "./sections/Policies/PrivacyPolicy";

import "./App.css";
import PricingPacks from "./sections/PricingPacks";
import Enquiry from "./sections/Enquirey";
import { ToastContainer } from "react-toastify";
import TermsandCondition from "./sections/Policies/TermsCondtion";
import RefundPolicy from "./sections/Policies/RefundPolicy";
import DataRetention from "./sections/Policies/DataRetention";
import ComplianceDesclaimer from "./sections/Policies/ComplianceDesclimer";
import TAKScoreMethod from "./sections/Policies/TAKScoremethod";
import AppTermsandCondition from "./sections/Policies/AppTermscondition";
import HelpForm from "./sections/HelpForm";

import FBOPortal from "./sections/FBOPortal";
import BusinessSetupSlider from "./sections/BusinessSetupSlider";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/fbo" element={<FBOPortal />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/termscondition" element={<TermsandCondition />} />
        <Route path="/refund" element={<RefundPolicy />} />
        <Route path="/dataretention" element={<DataRetention />} />
        <Route path="/compliancedesclimer" element={<ComplianceDesclaimer />} />
        <Route path="/takscoremethod" element={<TAKScoreMethod />} />
        <Route path="/apptermscondition" element={<AppTermsandCondition />} />

        <Route path="/pricing" element={<PricingPacks />} />
        <Route path="/enquiry" element={<Enquiry />} />
        <Route path="/helpform" element={<HelpForm />} />
        <Route
          path="/simple-setup"
          element={<BusinessSetupSlider standalone />}
        />
      </Routes>
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;
