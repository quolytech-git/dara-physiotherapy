export default function SectionBar({ label, number }) {
  return (
    <div className="section-bar">
      <span className="section-eyebrow">
        <span className="section-eyebrow-star" aria-hidden="true">
          *
        </span>
        <span>{label}</span>
      </span>
      <span className="section-num tnum">{number}</span>
    </div>
  );
}
