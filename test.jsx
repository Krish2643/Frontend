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
  const videoInputRef = useRef();

  const checkDeselect = (e) => {
    const clickedOnEmpty = e.target === e.target.getStage();
    if (clickedOnEmpty) setSelectedId(null);
  };

  
  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const id = `img-${images.length + 1}`;
      setImages([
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
      ]);
    };
    reader.readAsDataURL(file);
  };

  
  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    const id = `vid-${videos.length + 1}`;
    setVideos([
      ...videos,
      {
        id,
        src: url,
        x: 100,
        y: 100,
        width: 300,
        height: 200,
        rotation: 0,
      },
    ]);
  };

 
  const handleAddText = () => {
    if (!textInput.trim()) return;
    const id = `txt-${texts.length + 1}`;
    setTexts([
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
    ]);
    setTextInput("");
  };


  return (
    <div>
     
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

      <input
        type="file"
        accept="video/*"
        ref={videoInputRef}
        onChange={handleVideoUpload}
        style={{ marginLeft: 8 }}
      />

      
  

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
              key={txt.id}
              shapeProps={txt}
              isSelected={txt.id === selectedId}
              onSelect={() => setSelectedId(txt.id)}
              onChange={(newAttrs) => {
                const next = texts.slice();
                next[i] = newAttrs;
                setTexts(next);
              }}
            />
          ))}
        </Layer>

        {/* for images */}
        <Layer>
          {images.map((img, i) => (
            <ImageLayer
              key={img.id}
              shapeProps={img}
              isSelected={img.id === selectedId}
              onSelect={() => setSelectedId(img.id)}
              onChange={(newAttrs) => {
                const next = images.slice();
                next[i] = newAttrs;
                setImages(next);
              }}
            />
          ))}
        </Layer>

        {/* for videos */}
        
      </Stage>

     <VideoLayer />

    </div>
  );
};

export default App;
