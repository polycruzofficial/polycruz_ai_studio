import { useState } from "react";
import Layout from "components/ui/Layout";
import Step1 from "./components/steps/Step1";

const AudioPro = () => {
  const [step, setStep] = useState(1);

  return (
    <Layout>
      {step === 1 && <Step1 currentStep={step} setCurrentStep={setStep} />}
    </Layout>
  );
};

export default AudioPro;
