import { type PointerEvent, useEffect, useRef, useState } from "react";
import { Brush, Eraser } from "lucide-react";
import { getEraserCursor } from "./assets/eraserCursor";

type Tool = "brush" | "eraser";
const eraserSize = 30;
const brushSize = 5;
const brushColor = "#3196c9";

function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [tool, setTool] = useState<Tool | null>(null);
  const eraserCursor = getEraserCursor(eraserSize);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    contextRef.current = ctx;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width || 800;
      const height = rect.height || 400;
      const dpr = window.devicePixelRatio || 1;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = brushColor;
      ctx.lineWidth = brushSize;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    return () => window.removeEventListener("resize", resizeCanvas);
  }, []);

  useEffect(() => {
    const ctx = contextRef.current;
    if (!ctx) return;

    if (tool === "eraser") {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = eraserSize;
    } else {
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = brushColor;
      ctx.lineWidth = brushSize;
    }
  }, [tool]);

  const toggleTool = (selectedTool: Tool) => {
    setTool((currentTool) =>
      currentTool === selectedTool ? null : selectedTool,
    );
  };

  const getCoordinates = (event: PointerEvent<HTMLCanvasElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
  };

  const startDrawing = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!tool) return;
    event.preventDefault();

    const { x, y } = getCoordinates(event);
    contextRef.current?.beginPath();
    contextRef.current?.moveTo(x, y);
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDrawing(true);
  };

  const draw = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !tool) return;
    event.preventDefault();

    const { x, y } = getCoordinates(event);
    contextRef.current?.lineTo(x, y);
    contextRef.current?.stroke();
  };

  const stopDrawing = (event?: PointerEvent<HTMLCanvasElement>) => {
    contextRef.current?.closePath();
    if (event?.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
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
        onPointerDown={startDrawing}
        onPointerMove={draw}
        onPointerUp={stopDrawing}
        onPointerLeave={stopDrawing}
        onPointerCancel={stopDrawing}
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
