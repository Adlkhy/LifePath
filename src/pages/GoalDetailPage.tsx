import { Link, useNavigate, useParams } from "react-router-dom";
import { useLifeData } from "../hooks/use-life-data";
import { useMutation } from "../hooks/use-mutation";
import { goalsRepository } from "../repositories/goals.repository";
import type { GoalStatus } from "../types/database";
import { childProgress, dateLabel, label } from "../lib/lifepath";
import { PageHeading } from "../components/shared/PageHeading";
import { DeleteRecord } from "../components/shared/DeleteRecord";
import { Button } from "../components/ui/button";
import { GoalList } from "../components/goals/GoalList";
import { GoalConnections } from "../components/goals/GoalConnections";
import { MemorySection } from "../components/memories/MemorySection";
import { GoalProgression } from "../components/goals/GoalProgression";
import { GoalProgress } from "../components/goals/GoalProgress";
import { GoalSkills } from "../components/goals/GoalSkills";
import { FaArrowLeft } from "react-icons/fa";

export function GoalDetailPage() {
  const { id } = useParams();
  const { goals, chapters, refresh, patchGoal } = useLifeData();
  const mutation = useMutation();
  const navigate = useNavigate();
  const goal = goals.find((item) => item.id === id);
  if (!goal)
    return (
      <p>
        Goal not found.{" "}
        <Link to="/app/goals" className="underline">
          Back to goals
        </Link>
      </p>
    );
  const chapter = chapters.find((item) => item.id === goal.chapter_id);
  const parent = goals.find((item) => item.id === goal.parent_id);
  const progress = childProgress(goal.id, goals);
  async function status(value: GoalStatus) {
    await mutation.run(
      async () => {
        const saved = await goalsRepository.update(goal!.id, { status: value });
        patchGoal(saved.id, {
          status: saved.status,
          completed_at: saved.completed_at,
        });
      },
      value === "completed"
        ? `${label(goal!.type)} completed.`
        : "Goal status saved.",
    );
  }
  async function remove() {
    if (await mutation.run(() => goalsRepository.remove(goal!.id))) {
      refresh();
      navigate("/app/goals", { replace: true });
    }
  }
  return (
    <>
      <Button
        variant="outline"
        onClick={() => {
          if (window.history.state?.idx > 0) navigate(-1);
          else navigate("/app/goals", { replace: true });
        }}
      >
        <FaArrowLeft /> Back
      </Button>
      <PageHeading
        title={goal.title}
        description={`${label(goal.type)} · ${label(goal.status)}`}
      >
        <Button
          variant="outline"
          render={<Link to={`/app/goals/${goal.id}/edit`} />}
        >
          Edit goal
        </Button>
      </PageHeading>
      <div className="flex flex-wrap gap-2" aria-label="Change goal status">
        {goal.status !== "completed" && (
          <Button
            disabled={mutation.busy}
            onClick={() => void status("completed")}
          >
            Complete
          </Button>
        )}
        {goal.status !== "active" && (
          <Button
            variant="outline"
            disabled={mutation.busy}
            onClick={() => void status("active")}
          >
            {goal.status === "completed" || goal.status === "abandoned"
              ? "Reopen"
              : goal.status === "paused"
                ? "Resume"
                : "Start"}
          </Button>
        )}
        {goal.status === "active" && (
          <Button
            variant="outline"
            disabled={mutation.busy}
            onClick={() => void status("paused")}
          >
            Pause
          </Button>
        )}
        {!["completed", "abandoned"].includes(goal.status) && (
          <Button
            variant="destructive"
            className="hover:bg-destructive hover:text-destructive-foreground"
            disabled={mutation.busy}
            onClick={() => void status("abandoned")}
          >
            Abandon
          </Button>
        )}
      </div>
      {mutation.error && (
        <p role="alert" className="text-destructive">
          {mutation.error}
        </p>
      )}
      {goal.status === "completed" && (
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">
            Completion is saved. You can add a reflection now or come back
            later.
          </p>
          <Button
            variant="outline"
            render={
              <Link to={`/app/memories/new?goal=${goal.id}&kind=reflection`} />
            }
          >
            Write a reflection
          </Button>
        </div>
      )}
      <GoalProgression key={goal.id} goal={goal} />
      <dl className="grid gap-4 rounded-lg border bg-card p-4 text-card-foreground sm:grid-cols-2">
        <div>
          <dt className="text-sm text-muted-foreground">Chapter</dt>
          <dd>
            {chapter ? (
              <Link
                className="wrap-break-word underline"
                to={`/app/chapters/${chapter.id}`}
              >
                {chapter.title}
              </Link>
            ) : (
              "No chapter"
            )}
          </dd>
        </div>
        <div>
          <dt className="text-sm text-muted-foreground">Parent</dt>
          <dd>
            {parent ? (
              <Link
                className="wrap-break-word underline"
                to={`/app/goals/${parent.id}`}
              >
                {parent.title}
              </Link>
            ) : (
              "No parent"
            )}
          </dd>
        </div>
        <div>
          <dt className="text-sm text-muted-foreground">Deadline</dt>
          <dd>
            {goal.target_date ? dateLabel(goal.target_date) : "No deadline"}
          </dd>
        </div>
        <div>
          <dt className="text-sm text-muted-foreground">Category</dt>
          <dd className="wrap-break-word">
            {goal.category || "Uncategorized"}
          </dd>
        </div>
        {goal.priority != null && (
          <div>
            <dt className="text-sm text-muted-foreground">Priority</dt>
            <dd>{goal.priority}</dd>
          </div>
        )}
        {goal.completed_at && (
          <div>
            <dt className="text-sm text-muted-foreground">Completed</dt>
            <dd>{new Date(goal.completed_at).toLocaleString()}</dd>
          </div>
        )}
      </dl>
      {(
        [
          ["Description", goal.description],
          ["Why this matters", goal.motivation],
          ["Success criteria", goal.success_criteria],
        ] as const
      ).map(
        ([title, text]) =>
          text && (
            <section key={title} className="space-y-2">
              <h2 className="text-lg font-semibold">{title}</h2>
              <p className="whitespace-pre-wrap wrap-break-word">{text}</p>
            </section>
          ),
      )}
      <section className="space-y-4" aria-labelledby="steps-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="steps-heading" className="text-xl font-semibold">
            Milestones & steps
          </h2>
          <Button
            render={
              <Link
                to={`/app/goals/new?parent=${goal.id}&type=${goal.type === "milestone" ? "quest" : "milestone"}`}
              />
            }
          >
            Add a step
          </Button>
        </div>
        {progress.total > 0 && (
          <div>
            <p>
              {progress.completed} of {progress.total} direct steps complete (
              {Math.round((progress.completed / progress.total) * 100)}%)
            </p>
            <GoalProgress
              label="Direct child completion"
              total={progress.total}
              completed={progress.completed}
            />
          </div>
        )}
        <GoalList
          goals={goals.filter((item) => item.parent_id === goal.id)}
          empty="Break this goal into milestones or quests. Steps can have their own nested steps."
        />
      </section>
      <GoalConnections key={`connections:${goal.id}`} goal={goal} />
      <GoalSkills key={`skills:${goal.id}`} goalId={goal.id} />
      <MemorySection key={`memories:${goal.id}`} goalId={goal.id} />
      <DeleteRecord
        key={`delete:${goal.id}`}
        name="goal"
        explanation="Its children and journey history will remain; its connections will be removed."
        busy={mutation.busy}
        error={mutation.error}
        onDelete={() => void remove()}
      />
    </>
  );
}
