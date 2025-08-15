import type { TaskAssignment, TaskReport } from 'lib/types/task.no-deps';

export interface ExecutableReport {
    assignment: TaskAssignment;
    report: TaskReport;
}
