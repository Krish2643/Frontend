import React, { useState, useRef } from "react";
import { Stage, Layer } from "react-konva";
import ImageLayer from "./components/ImageLayer";
import TextLayer from "./components/TextLayer";
import VideoLayer from "./components/VideoLayer";

const App = () => {
  const [images, setImages] = useState([]);
  const [texts, setTexts] = useState([]);
  const [videos, setVideos] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [textInput, setTextInput] = useState("");

  const fileInputRef = useRef();
  

  //  Undo/Redo state
  const history = useRef([]);
  const historyStep = useRef(-1);

  // Save current state to history
  const saveHistory = (newState) => {
    history.current = history.current.slice(0, historyStep.current + 1);
    history.current.push(newState);
    historyStep.current++;
  };

  // Load history state
  const loadHistory = (step) => {
    const state = history.current[step];
    if (state) {
      setImages(state.images);
      setTexts(state.texts);
      setVideos(state.videos);
    }
  };

  const handleUndo = () => {
    if (historyStep.current > 0) {
      historyStep.current -= 1;
      loadHistory(historyStep.current);
    }
  };

  const handleRedo = () => {
    if (historyStep.current < history.current.length - 1) {
      historyStep.current += 1;
      loadHistory(historyStep.current);
    }
  };

  // Image Upload
  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const id = `img-${images.length + 1}`;
      const newImages = [
        ...images,
        {
          id,
          src: reader.result,
          x: 50,
          y: 50,
          width: 200,
          height: 200,
          rotation: 0,
        },
      ];
      setImages(newImages);
      saveHistory({ images: newImages, texts, videos });
    };
    reader.readAsDataURL(file);
  };

  //  Add Text 
  const handleAddText = () => {
    if (!textInput.trim()) return;
    const id = `txt-${texts.length + 1}`;
    const newTexts = [
      ...texts,
      {
        id,
        x: 60,
        y: 60,
        text: textInput,
        fontSize: 24,
        fontFamily: "Arial",
        fill: "black",
        width: 200,
        rotation: 0,
      },
    ];
    setTexts(newTexts);
    saveHistory({ images, texts: newTexts, videos });
    setTextInput("");
  };

  //  Deselect 
  const checkDeselect = (e) => {
    const clickedOnEmpty = e.target === e.target.getStage();
    if (clickedOnEmpty) setSelectedId(null);
  };

  return (
    <div>
      {/* Controls */}
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleUpload}
      />

      <input
        type="text"
        value={textInput}
        placeholder="Enter text"
        onChange={(e) => setTextInput(e.target.value)}
        style={{ marginLeft: 8 }}
      />
      <button onClick={handleAddText} style={{ marginLeft: 6 }}>
        Add Text
      </button>


      {/* Undo / Redo Buttons */}
      <button onClick={handleUndo} style={{ marginLeft: 10 }}>
        Undo
      </button>
      <button onClick={handleRedo} style={{ marginLeft: 5 }}>
        Redo
      </button>

      {/* Canvas */}
      <Stage
        width={window.innerWidth}
        height={window.innerHeight}
        onMouseDown={checkDeselect}
        onTouchStart={checkDeselect}
        style={{ border: "1px solid #ccc", marginTop: "10px" }}
      >
        {/* Texts */}
        <Layer>
          {texts.map((txt, i) => (
            <TextLayer
              key={i}
              shapeProps={txt}
              isSelected={txt.id === selectedId}
              onSelect={() => setSelectedId(txt.id)}
              onChange={(newAttrs) => {
                const next = texts.slice();
                next[i] = newAttrs;
                setTexts(next);
                saveHistory({ images, texts: next, videos });
              }}
            />
          ))}
        </Layer>

        {/* Images */}
        <Layer>
          {images.map((img, i) => (
            <ImageLayer
              key={i}
              shapeProps={img}
              isSelected={img.id === selectedId}
              onSelect={() => setSelectedId(img.id)}
              onChange={(newAttrs) => {
                const next = images.slice();
                next[i] = newAttrs;
                setImages(next);
                saveHistory({ images: next, texts, videos });
              }}
            />
          ))}
        </Layer>

        
      </Stage>

      <VideoLayer />
   

    </div>
  );
};

export default App;
