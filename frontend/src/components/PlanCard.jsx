import { Link } from "react-router-dom";
import { LEVEL_LABELS, STATUS_LABELS, getProgress } from "../utils/plan";
import { ProgressBar } from "./ui";

const STATUS_STYLES = {
  planned: "bg-slate-100 text-slate-700",
  "in-progress": "bg-amber-100 text-amber-800",
  completed: "bg-teal-100 text-teal-800",
};

export default function PlanCard({ plan, onDelete, deleting }) {
  const { done, total, percent } = getProgress(plan);

  return (
    <article className="card flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg">{plan.career}</h3>
        <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLES[plan.status]}`}>{STATUS_LABELS[plan.status]}</span>
      </div>

      <p className="text-sm text-slate-600">
        {LEVEL_LABELS[plan.level]} დონე · კვირაში {plan.hoursPerWeek} საათი{plan.aiGenerated ? " · AI გეგმა" : ""}
      </p>

      <div>
        <div className="mb-1 flex justify-between text-xs text-slate-600">
          <span>პროგრესი</span>
          <span>{total ? `${done}/${total} (${percent}%)` : "დავალებები არ არის"}</span>
        </div>
        <ProgressBar percent={percent} />
      </div>

      <div className="mt-auto flex gap-2">
        <Link to={`/plans/${plan._id}`} className="btn-primary flex-1">გახსნა</Link>
        <button type="button" onClick={() => onDelete(plan)} disabled={deleting} className="btn-danger">
          {deleting ? "იშლება..." : "წაშლა"}
        </button>
      </div>
    </article>
  );
}
