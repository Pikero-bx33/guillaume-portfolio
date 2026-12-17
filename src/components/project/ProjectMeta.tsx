type ProjectMetaProps = {
  roleLabel: string;
  durationLabel: string;
  statusLabel: string;
  role: string;
  duration: string;
  status: string;
};

export default function ProjectMeta({
  roleLabel,
  durationLabel,
  statusLabel,
  role,
  duration,
  status,
}: ProjectMetaProps) {
  return (
    <dl className="contents">
      {[[durationLabel, duration], [roleLabel, role], [statusLabel, status]].map(([label, value]) => (
        <div key={label} className="v2-meta-tile">
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
