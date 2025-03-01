import { useState } from "react";
import Layout from "components/ui/Layout";
import Step1 from "./components/steps/Step1";
import Step2 from "./components/steps/Step2";
import Step3 from "./components/steps/Step3";

const AudioPro = () => {
  const [step, setStep] = useState(1);

  return (
    <Layout>
      {step === 1 && <Step1 setCurrentStep={setStep} />}
      {step === 2 && <Step2 setCurrentStep={setStep} />}
      {step === 3 && <Step3 setCurrentStep={setStep} />}
    </Layout>
  );
};

export default AudioPro;
