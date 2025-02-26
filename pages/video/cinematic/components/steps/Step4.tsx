import classNames from "classnames";
import { Dispatch, SetStateAction, useState } from "react";
import { ImUpload2 } from "react-icons/im";
import { FaDrum, FaGuitar, FaMusic, FaPlay } from "react-icons/fa";
import { IoPlaySkipBackSharp, IoPlaySkipForward } from "react-icons/io5";

const soundTrackList = [
  {
    label: "Epic Orchestral",
    description: "Dramatic orchestral music with powerful crescendos",
  },
  {
    label: "Ambient Electronic",
    description: "Smooth electronic beats with atmosspheric pads",
  },
  {
    label: "Cinematic Score",
    description: "Professional film-style background music",
  },
];

const AIVideoGeneratorTop: React.FC<{
  currentStep: number;
  setCurrentStep: Dispatch<SetStateAction<number>>;
}> = ({ currentStep, setCurrentStep }) => {
  const [selectedSoundTrack, setSelectedSoundTrack] = useState(
    soundTrackList[0].label
  );

  return (
    <div id="app-container" className="bg-neutral-50">
      <main id="main-content" className="container mx-auto px-4 py-8">
        <div id="progress-bar" className="mb-8">
          <div className="flex justify-between">
            <span className="text-2xl"></span>
            <div className="flex items-center gap-x-4">
              <span className="text-sm text-neutral-600">
                Step {currentStep} of 12
              </span>
              <div className="w-32 h-2 bg-gray-700 rounded-full overflow-hidden">
                <div
                  style={{ width: (128 / 12) * currentStep }}
                  className="h-2 bg-white rounded-full"
                />
              </div>
            </div>
          </div>
        </div>

        <section id="style-selection" className="mb-12">
          <div className="flex justify-between items-center">
            <h2 className="text-xl mb-6">Soundtrack Selection</h2>
            <button className="px-5 py-3 flex items-center gap-3 border rounded-lg border-slate-700">
              <ImUpload2 />
              <span>Upload Custom Audio</span>
            </button>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-6">
            {soundTrackList.map((item, index) => (
              <div
                onClick={() => setSelectedSoundTrack(item.label)}
                key={index}
                className={classNames(
                  `border rounded-xl p-4 hover:shadow-lg cursor-pointer hover:border-slate-300`,
                  item.label === selectedSoundTrack
                    ? "border-slate-300"
                    : "border-slate-700"
                )}
              >
                <div className="bg-gray-700 h-40 rounded-lg flex items-center justify-center mb-4">
                  {item.label === soundTrackList[0].label && (
                    <FaDrum size={32} />
                  )}
                  {item.label === soundTrackList[1].label && (
                    <FaGuitar size={32} />
                  )}
                  {item.label === soundTrackList[2].label && (
                    <FaMusic size={32} />
                  )}
                </div>
                <h3>{item.label}</h3>
                <p className="mt-3 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

const Step3: React.FC<{
  currentStep: number;
  setCurrentStep: Dispatch<SetStateAction<number>>;
}> = ({ currentStep, setCurrentStep }) => {
  return (
    <div className="flex-1 p-[30px] space-y-10 overflow-auto">
      <AIVideoGeneratorTop
        currentStep={currentStep}
        setCurrentStep={setCurrentStep}
      />

      <div className="px-10 py-5 border space-y-5 rounded-xl border-slate-700">
        <RangePicker label="Volume" />
        <RangePicker label="Duration" durationPicker />
      </div>

      <div className="flex justify-center items-center gap-2 px-10 py-5 border rounded-xl border-slate-700">
        <button className="w-8 h-8 flex justify-center items-center rounded-full text-black bg-gray-500">
          <IoPlaySkipBackSharp />
        </button>
        <button className="w-12 h-12 flex justify-center items-center rounded-full bg-gray-700">
          <FaPlay />
        </button>
        <button className="w-8 h-8 flex justify-center items-center rounded-full text-black bg-gray-500">
          <IoPlaySkipForward />
        </button>
      </div>

      <div id="navigation-buttons" className="flex justify-between">
        <button
          onClick={() => setCurrentStep((prev) => prev - 1)}
          className="px-6 py-2 border rounded-lg hover:bg-zinc-700"
        >
          <i className="fa-solid fa-arrow-left mr-2"></i>Back
        </button>
        <button
          onClick={() => setCurrentStep((prev) => prev + 1)}
          className="px-6 py-2 border rounded-lg hover:bg-zinc-700"
        >
          Continue<i className="fa-solid fa-arrow-right ml-2"></i>
        </button>
      </div>
    </div>
  );
};

const RangePicker = ({
  label,
  min = 0,
  max = 100,
  durationPicker,
}: {
  label: string;
  min?: number;
  max?: number;
  durationPicker?: boolean;
}) => {
  const [range, setRange] = useState(0);

  const minutes = Math.floor(range / 60);
  const seconds = range % 60;

  return (
    <div>
      <div className="flex justify-between">
        <span>{label}</span>
        {durationPicker ? (
          <span>
            {minutes}:{seconds}
          </span>
        ) : (
          <span>{range}%</span>
        )}
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={range}
        onChange={(e) => setRange(+e.target.value)}
        className="w-full"
      />
    </div>
  );
};

export default Step3;
