import { Text, Transformer } from "react-konva";
import { useRef, useEffect, useState } from "react";

const TextLayer = ({ shapeProps, isSelected, onSelect, onChange }) => {
  const [textWidth, setTextWidth] = useState(shapeProps.width || 200);
  const textRef = useRef();
  const trRef = useRef();

  useEffect(() => {
    if (isSelected && trRef.current && textRef.current) {
      trRef.current.nodes([textRef.current]);
      trRef.current.getLayer().batchDraw();
    }
  }, [isSelected]);

  return (
    <>
      <Text
        ref={textRef}
        {...shapeProps}
        width={textWidth}
        draggable
        onClick={onSelect}
        onTap={onSelect}
        onDragEnd={(e) => {
          onChange({
            ...shapeProps,
            x: e.target.x(),
            y: e.target.y(),
            width: textWidth,
          });
        }}
        onTransform={() => {
          const node = textRef.current;
          const newWidth = node.width() * node.scaleX();
          setTextWidth(newWidth);
          node.scaleX(1); 
          onChange({
            ...shapeProps,
            x: node.x(),
            y: node.y(),
            width: newWidth,
          });
        }}
      />
      {isSelected && (
        <Transformer
          ref={trRef}
          enabledAnchors={["middle-left", "middle-right"]}
        />
      )}
    </>
  );
};

export default TextLayer;
