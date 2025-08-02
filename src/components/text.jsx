import React, { useState } from "react";
import { DndContext, useDraggable } from "@dnd-kit/core";

// This is the draggable + editable text component
function DraggableText({ x, y, onDragEnd }) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState("I am text");

  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: "draggable-text",
    disabled: isEditing, // Disable dragging while editing
  });

  const dragX = transform ? x + transform.x : x;
  const dragY = transform ? y + transform.y : y;

  const style = {
    transform: `translate3d(${dragX}px, ${dragY}px, 0)`,
    position: "absolute",
    top: 0,
    left: 0,
    cursor: isEditing ? "text" : "grab",
    userSelect: "none",
    zIndex: isEditing ? 10 : 1,
  };

  function handleDoubleClick(e) {
    e.stopPropagation();
    setIsEditing(true);
  }

  function handleBlur() {
    setIsEditing(false);
  }

  function handleChange(e) {
    setText(e.target.value);
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...(!isEditing ? listeners : {})}
      {...attributes}
    >
      {isEditing ? (
        <input
          value={text}
          onChange={handleChange}
          onBlur={handleBlur}
          autoFocus
          style={{
            fontSize: "2em",
            fontWeight: "bold",
            width: "200px",
            background: "white",
            border: "1px solid gray",
          }}
        />
      ) : (
        <h1 onDoubleClick={handleDoubleClick}>{text}</h1>
      )}
    </div>
  );
}

// Root component: manages drag state
export default function Text() {
  const [position, setPosition] = useState({ x: 100, y: 100 });

  function handleDragEnd(event) {
    const { delta } = event;
    setPosition((pos) => ({
      x: pos.x + delta.x,
      y: pos.y + delta.y,
    }));
  }

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <DraggableText x={position.x} y={position.y} />
    </DndContext>
  );
}
