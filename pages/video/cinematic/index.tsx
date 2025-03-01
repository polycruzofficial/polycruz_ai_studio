import React, { useState } from "react";
import Layout from "components/ui/Layout";
import Step1 from "./components/steps/Step1";
import Step2 from "./components/steps/Step2";
import Step3 from "./components/steps/Step3";
import Step4 from "./components/steps/Step4";
import Step5 from "./components/steps/Step5";
import Step6 from "./components/steps/Step6";
import Step7 from "./components/steps/Step7";

const Video = () => {
  const [step, setStep] = useState(1);

  return (
    <Layout>
      {step === 1 && <Step1 currentStep={step} setCurrentStep={setStep} />}
      {step === 2 && <Step2 currentStep={step} setCurrentStep={setStep} />}
      {step === 3 && <Step3 currentStep={step} setCurrentStep={setStep} />}
      {step === 4 && <Step4 currentStep={step} setCurrentStep={setStep} />}
      {step === 5 && <Step5 setCurrentStep={setStep} />}
      {step === 6 && <Step6 setCurrentStep={setStep} />}
      {step === 7 && <Step7 setCurrentStep={setStep} />}
    </Layout>
  );
};

export default Video;
