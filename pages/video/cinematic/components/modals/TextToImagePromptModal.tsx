import { Dispatch, SetStateAction, useState } from "react";

const TextToImagePromptModal: React.FC<{
  onClose: () => void;
  setCurrentStep: Dispatch<SetStateAction<number>>;
}> = ({ onClose, setCurrentStep }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState("");

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-zinc-800 p-6 rounded-lg shadow-lg w-96">
        <h2 className="text-xl font-semibold mb-2 text-white">Context</h2>
        <textarea
          className="w-full border p-2 rounded-lg focus:ring-2 bg-transparent "
          rows={3}
          placeholder="Type your prompt here..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        ></textarea>
        <div className="flex justify-end space-x-2 mt-4">
          <button
            onClick={() => {
              setCurrentStep(prev => prev + 1);
              onClose();
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Open Chat Prompt
      </button>

      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-96">
            <h2 className="text-xl font-semibold mb-2">Chat Prompt</h2>
            <textarea
              className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-500"
              rows={3}
              placeholder="Type your prompt here..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            ></textarea>
            <div className="flex justify-end space-x-2 mt-4">
              <button
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert(`Prompt Submitted: ${prompt}`);
                  setIsOpen(false);
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TextToImagePromptModal;
