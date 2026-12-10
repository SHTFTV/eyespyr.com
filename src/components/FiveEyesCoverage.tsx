import { Eye } from "lucide-react";

export function FiveEyesCoverage({ count }: { count: 4.5 | 5 }) {
  return (
    <div className="eye-coverage">
      <span className="eye-coverage__icons" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <span className="eye-coverage__icon" key={index}>
            <Eye size={23} strokeWidth={1.4} />
            <Eye
              className="eye-coverage__fill"
              size={23}
              strokeWidth={1.6}
              style={{ clipPath: count - index === 0.5 ? "inset(0 50% 0 0)" : undefined }}
            />
          </span>
        ))}
      </span>
      <strong>{count} / 5 eyes</strong>
      <span>Example coverage</span>
    </div>
  );
}
