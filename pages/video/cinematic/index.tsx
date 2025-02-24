import React, { useState } from "react";
import Layout from "components/ui/Layout";
import Step1 from "./components/steps/Step1";
import Step2 from "./components/steps/Step2";

const Video = () => {
  const [step, setStep] = useState(1);

  return (
    <Layout>
      {step === 1 && <Step1 currentStep={step} setCurrentStep={setStep} />}
      {step === 2 && <Step2 currentStep={step} setCurrentStep={setStep} />}
    </Layout>
  );
};

export default Video;
