import Layout from "components/ui/Layout";
import MusicGeneration from "./components/MusicGeneration";
import MusicSection from "./components/MusicSection";

const Audio = () => {
  return (
    <Layout>
      <div className="flex-1 p-[30px] flex gap-3 overflow-auto">
        <MusicGeneration />
        <MusicSection />
      </div>
    </Layout>
  );
};

export default Audio;
