import { Eye } from "lucide-react";

export function FiveEyesCoverage({ count }: { count: 4.5 | 5 }) {
  return (
    <div className="eye-coverage">
      <span className="eye-coverage__icons" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <span className="eye-coverage__lens" data-half={count - index === 0.5} key={index}>
            <Eye size={34} strokeWidth={1.25} />
            <span className="eye-coverage__active"><Eye size={34} strokeWidth={1.55} /></span>
          </span>
        ))}
      </span>
      <strong>{count} / 5 eyes</strong>
      <span>Example coverage</span>
    </div>
  );
}
