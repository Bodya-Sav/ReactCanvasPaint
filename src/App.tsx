import { type MouseEvent, useEffect, useRef, useState } from "react";
import { Brush, Eraser } from "lucide-react";
import { getEraserCursor } from "./assets/eraserCursor";

type Tool = "brush" | "eraser";
const eraserSize = 30;

function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [tool, setTool] = useState<Tool | null>(null);
  const eraserCursor = getEraserCursor(eraserSize);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = 800;
      canvas.height = 400;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.lineCap = "round";
        ctx.lineWidth = 5;
        contextRef.current = ctx;
      }
    }
  }, []);

  useEffect(() => {
    const ctx = contextRef.current;
    if (!ctx) return;

    if (tool === "eraser") {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = eraserSize;
    } else {
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = "#3196c9";
      ctx.lineWidth = 5;
    }
  }, [tool]);

  const toggleTool = (selectedTool: Tool) => {
    setTool((currentTool) =>
      currentTool === selectedTool ? null : selectedTool,
    );
  };

  const startDrawing = (event: MouseEvent<HTMLCanvasElement>) => {
    if (!tool) return;
    const { offsetX, offsetY } = event.nativeEvent;
    contextRef.current?.beginPath();
    contextRef.current?.moveTo(offsetX, offsetY);
    setIsDrawing(true);
  };

  const draw = (event: MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !tool) return;
    const { offsetX, offsetY } = event.nativeEvent;
    contextRef.current?.lineTo(offsetX, offsetY);
    contextRef.current?.stroke();
  };

  const stopDrawing = () => {
    contextRef.current?.closePath();
    setIsDrawing(false);
  };

  const getCursor = (tool: Tool | null) => {
    if (!tool) return "not-allowed";
    return tool === "brush" ? "crosshair" : eraserCursor;
  };

  return (
    <div className="container">
      <canvas
        ref={canvasRef}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        className="canvas"
        style={{ cursor: getCursor(tool) }}
      />
      <div className="tools-panel">
        <button
          onClick={() => toggleTool("brush")}
          style={{
            backgroundColor: tool === "brush" ? "#3196c9" : "#f0f0f0",
            color: tool === "brush" ? "white" : "black",
          }}>
          <Brush className="button-icon" />
          Кисть
        </button>
        <button
          onClick={() => toggleTool("eraser")}
          style={{
            backgroundColor: tool === "eraser" ? "#3196c9" : "#f0f0f0",
            color: tool === "eraser" ? "white" : "black",
          }}>
          <Eraser className="button-icon" />
          Ластик
        </button>
      </div>
    </div>
  );
}

export default App;
