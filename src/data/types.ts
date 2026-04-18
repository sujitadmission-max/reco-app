export type Assignment = {
  id: string;
  course: string;
  courseColor: string;
  title: string;
  type: 'Paper' | 'Homework' | 'Exam' | 'Reading' | 'Lab';
  due: string;
  dueDays: number;
  weight: 'small' | 'medium' | 'big';
};

export type Task = {
  id: string;
  minutes: number;
  title: string;
  course: string;
  color: string;
  partOf: string;
  note: string;
  done: boolean;
};

export type DayData = {
  day: string;
  date: number;
  load: number;
  tasks: number;
  done?: boolean;
  today?: boolean;
  dueToday?: string[];
};

export type BreakdownStep = {
  day: string;
  task: string;
  mins: number;
  status: 'done' | 'today' | 'upcoming' | 'due';
};
