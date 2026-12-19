const CanvasLoader = () => {
  return (
    <div
      role='status'
      aria-label='Loading 3D model'
      className='pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center'
    >
      <span className='canvas-loader'></span>
      <p
        style={{
          fontSize: 14,
          color: "#F1F1F1",
          fontWeight: 800,
          marginTop: 40,
        }}
      >
        Loading...
      </p>
    </div>
  );
};

export default CanvasLoader;
