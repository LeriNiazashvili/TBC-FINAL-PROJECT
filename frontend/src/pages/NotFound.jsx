import { Link } from "react-router-dom";
import { EmptyState } from "../components/ui";

export default function NotFound() {
  return (
    <EmptyState
      title="გვერდი ვერ მოიძებნა"
      text="შესაძლოა მისამართი შეიცვალა ან არასწორად აკრიბე."
      action={<Link to="/" className="btn-primary">მთავარ გვერდზე დაბრუნება</Link>}
    />
  );
}
