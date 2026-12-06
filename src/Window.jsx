export default function Window({ title, children, className = '' }) {
  return (
    <section className={`win ${className}`}>
      <div className="win-bar">
        <span>✦ {title}</span>
        <span className="win-btns" aria-hidden="true"><i>_</i><i>□</i><i>x</i></span>
      </div>
      <div className="win-body">{children}</div>
    </section>
  );
}