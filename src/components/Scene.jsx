import Avatar from './Avatar.jsx';

export default function Scene({ avatar = 'elena', accent = 'teal' }) {
  return (
    <div className={`scene accent-${accent}`} aria-hidden="true">
      <div className="scene-wall" />
      <div className="scene-floor" />

      <div className="scene-window">
        <div className="scene-sky" />
        <div className="scene-cloud scene-cloud-a" />
        <div className="scene-cloud scene-cloud-b" />
        <div className="scene-window-cross" />
      </div>

      <div className="scene-frame">500</div>

      <div className="scene-clock">
        <span className="clock-hand" />
      </div>

      <div className="scene-plant">🪴</div>

      <div className="scene-desk">
        <div className="scene-monitor">
          <div className="scene-screen" />
          <div className="scene-stand" />
        </div>
        <div className="scene-mug" />
        <div className="scene-desk-top" />
      </div>

      <div className="scene-char">
        <Avatar variant={avatar} size={158} className="char-avatar" />
      </div>
    </div>
  );
}
