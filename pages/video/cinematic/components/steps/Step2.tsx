import classNames from "classnames";
import { Dispatch, SetStateAction, useState } from "react";
import { CiMenuKebab } from "react-icons/ci";

const AIVideoGeneratorTop: React.FC<{
  currentStep: number;
}> = ({ currentStep }) => {
  const [selectedVideoStyle, setSelectedVideoStype] = useState("Realistic");

  return (
    <div id="app-container" className="bg-neutral-50">
      <main id="main-content" className="container mx-auto px-4 py-8">
        <div id="progress-bar" className="mb-8">
          <div className="flex justify-between">
            <span className="text-2xl">Style & Cast Selection</span>
            <div className="flex items-center gap-x-4">
              <span className="text-sm text-neutral-600">
                Step {currentStep} of 12
              </span>
              <div className="w-32 h-2 bg-gray-700 rounded-full overflow-hidden">
                <div
                  style={{ width: (128 / 12) * currentStep }}
                  className="h-2 bg-white rounded-full"
                ></div>
              </div>
            </div>
          </div>
        </div>

        <section id="style-selection" className="mb-12">
          <h2 className="text-xl mb-6">Select Video Style</h2>
          <div className="grid grid-cols-4 gap-6">
            {["Realistic", "Anime", "Cyberpunk", "Fantasy"].map((style) => (
              <div
                onClick={() => setSelectedVideoStype(style)}
                key={style}
                className={classNames(
                  `border rounded-xl p-4 hover:shadow-lg cursor-pointer hover:border-slate-300`,
                  style === selectedVideoStyle
                    ? "border-slate-300"
                    : "border-slate-700"
                )}
              >
                <div className="bg-gray-700 h-40 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-white">{style} Preview</span>
                </div>
                <h3>{style}</h3>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

const AIVideoGeneratorBottom: React.FC<{
  currentStep: number;
  setCurrentStep: Dispatch<SetStateAction<number>>;
}> = ({ currentStep, setCurrentStep }) => {
  const [characters, setCharacters] = useState([1, 2]);
  const [selectedCharacter, setSelectedCharacter] = useState(1);

  return (
    <div id="app-container" className="bg-neutral-50">
      <main id="main-content" className="container mx-auto px-4 py-8">
        <section id="cast-selection" className="mb-12">
          <h2 className="text-xl mb-6">Cast Selection</h2>
          <div className="grid grid-cols-3 gap-8">
            {characters.map((character) => (
              <div
                onClick={() => setSelectedCharacter(character)}
                key={character}
                className={classNames(
                  `cast-card border rounded-xl p-6 hover:border-slate-300`,
                  character === selectedCharacter
                    ? "border-slate-300"
                    : "border-slate-700"
                )}
              >
                <div className="flex justify-between mb-4">
                  <h3>Character {character}</h3>
                  <button className="text-neutral-600 hover:text-neutral-900">
                    <CiMenuKebab />
                  </button>
                </div>
                <div className="bg-gray-700 h-48 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-white">Character Preview</span>
                </div>
                <div className="space-y-4">
                  <div className="flex flex-col">
                    <label className="text-sm text-neutral-600 mb-1">Age</label>
                    <input type="range" className="w-full" />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-sm text-neutral-600 mb-1">
                      Emotion
                    </label>
                    <select className="border rounded-lg px-3 py-2 bg-transparent">
                      <option className="bg-white text-black">Happy</option>
                      <option className="bg-white text-black">Sad</option>
                      <option className="bg-white text-black">Neutral</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
            <div
              id="add-character"
              onClick={() =>
                setCharacters((prev) => [...prev, prev.length + 1])
              }
              className="border-2 border-dashed rounded-xl p-6 flex items-center justify-center cursor-pointer hover:bg-neutral-50"
            >
              <div className="text-center">
                <i className="fa-solid fa-plus text-3xl text-neutral-400 mb-2"></i>
                <p className="text-neutral-600">Add New Character</p>
              </div>
            </div>
          </div>
        </section>
        <div
          id="navigation-buttons"
          className={classNames(
            `flex`,
            currentStep === 1 ? "justify-end" : "justify-between"
          )}
        >
          {currentStep !== 1 && (
            <button className="px-6 py-2 border rounded-lg hover:bg-zinc-700">
              <i className="fa-solid fa-arrow-left mr-2"></i>Back
            </button>
          )}
          <button
            onClick={() => setCurrentStep((prev) => prev + 1)}
            className="px-6 py-2 border rounded-lg hover:bg-zinc-700"
          >
            Continue<i className="fa-solid fa-arrow-right ml-2"></i>
          </button>
        </div>
      </main>
    </div>
  );
};

const Step2: React.FC<{
  currentStep: number;
  setCurrentStep: Dispatch<SetStateAction<number>>;
}> = ({ currentStep, setCurrentStep }) => {
  return (
    <>
      <AIVideoGeneratorTop currentStep={currentStep} />
      <AIVideoGeneratorBottom
        currentStep={currentStep}
        setCurrentStep={setCurrentStep}
      />
      u
    </>
  );
};

export default Step2;
