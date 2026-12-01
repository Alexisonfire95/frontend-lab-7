import { useRef, useState } from "react";

const DEFAULT_WIDTH = 600;
const SIZE_STEP = 50;
const MIN_WIDTH = 150;
const MAX_WIDTH = 1000;

function Image() {
  const nextIdRef = useRef(2);
  const [images, setImages] = useState([{ id: 1, width: DEFAULT_WIDTH }]);
  const hasImages = images.length > 0;

  const handleAdd = () => {
    const id = nextIdRef.current++;
    setImages((prev) => [...prev, { id, width: DEFAULT_WIDTH }]);
  };

  const handleResize = (delta) => {
    setImages((prev) => {
      if (prev.length === 0) return prev;
      const lastIndex = prev.length - 1;
      const nextWidth = Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, prev[lastIndex].width + delta));
      return prev.map((img, index) => (index === lastIndex ? { ...img, width: nextWidth } : img));
    });
  };

  const handleDelete = () => {
    setImages((prev) => prev.slice(0, -1));
  };

  return (
    <>
      <div className="city-images">
        {images.map((item) => (
          <a
            key={item.id}
            className="city-link"
            href="https://omr.gov.ua/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="./imgs/odesa.jpg"
              alt="Одеський національний академічний театр опери та балету"
              style={{ width: `${item.width}px` }}
            />
          </a>
        ))}
      </div>

      <div className="controls">
        <button type="button" className="btn btn--add" onClick={handleAdd}>
          Додати
        </button>
        <button
          type="button"
          className="btn btn--resize"
          onClick={() => handleResize(SIZE_STEP)}
          disabled={!hasImages}
        >
          Збільшити
        </button>
        <button
          type="button"
          className="btn btn--resize"
          onClick={() => handleResize(-SIZE_STEP)}
          disabled={!hasImages}
        >
          Зменшити
        </button>
        <button
          type="button"
          className="btn btn--delete"
          onClick={handleDelete}
          disabled={!hasImages}
        >
          Видалити
        </button>
      </div>
    </>
  );
}

export default Image;
