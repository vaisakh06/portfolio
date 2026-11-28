export function SceneBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 bg-[var(--scene-bg)] transition-colors duration-700 ease-out"
    />
  );
}
