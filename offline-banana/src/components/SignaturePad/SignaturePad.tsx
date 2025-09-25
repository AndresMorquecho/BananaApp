import { useEffect, useRef, useState } from 'react';
import styles from './SignaturePad.module.css';

interface Props {
  onSave: (dataUrl: string) => void;
  onCancel?: () => void;
}

export default function SignaturePad({ onSave, onCancel }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const drawing = useRef(false);
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = canvas.clientWidth * dpr;
    canvas.height = canvas.clientHeight * dpr;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.scale(dpr, dpr);
      ctx.lineWidth = 2;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#000';
      ctxRef.current = ctx;
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    }
  }, []);

  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    if ('touches' in e) {
      const t = e.touches[0];
      return { x: t.clientX - rect.left, y: t.clientY - rect.top };
    }
    const m = e as React.MouseEvent;
    return { x: m.clientX - rect.left, y: m.clientY - rect.top };
  };

  const start = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    drawing.current = true;
    const { x, y } = getPos(e);
    ctxRef.current!.beginPath();
    ctxRef.current!.moveTo(x, y);
  };
  const move = (e: React.MouseEvent | React.TouchEvent) => {
    if (!drawing.current) return;
    const { x, y } = getPos(e);
    ctxRef.current!.lineTo(x, y);
    ctxRef.current!.stroke();
  };
  const end = () => {
    drawing.current = false;
  };

  const clear = () => {
    const canvas = canvasRef.current!;
    ctxRef.current!.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    ctxRef.current!.fillStyle = '#fff';
    ctxRef.current!.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    setPreview(null);
  };
  const save = () => {
    const dataUrl = canvasRef.current!.toDataURL('image/png');
    setPreview(dataUrl);
    onSave(dataUrl);
  };

  return (
    <div>
      <canvas
        ref={canvasRef}
        className={styles.pad}
        onMouseDown={start}
        onMouseMove={move}
        onMouseUp={end}
        onMouseLeave={end}
        onTouchStart={start}
        onTouchMove={move}
        onTouchEnd={end}
      />
      <div className={styles.controls}>
        <button onClick={clear}>Limpiar</button>
        <button onClick={save}>Guardar</button>
        {onCancel && <button onClick={onCancel}>Cancelar</button>}
      </div>
      {preview && <img className={styles.preview} src={preview} alt="Firma" />}
    </div>
  );
}



