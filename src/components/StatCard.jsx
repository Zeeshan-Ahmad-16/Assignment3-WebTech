export default function StatCard({ label, value, accent }) {
  return (
    <div className="card stat" style={{ borderTopColor: accent }}>
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}
