import "../styles/page.css";

type ExperienceCardProps = {
  company: string;
  role: string;
  dates: string;
  current?: boolean;
};

export default function ExperienceCard({
  company,
  role,
  dates,
  current = false,
}: ExperienceCardProps) {
  return (
    <li className={`timeline-item${current ? " timeline-item-current" : ""}`}>
      <span className="timeline-marker" aria-hidden="true" />
      <div className="timeline-card">
        <p className="timeline-dates">{dates}</p>
        <h3 className="timeline-company">{company}</h3>
        <p className="timeline-role">{role}</p>
      </div>
    </li>
  );
}
