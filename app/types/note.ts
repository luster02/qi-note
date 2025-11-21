export interface Note {
  id: number;
  title: string;
  content: string | string[];
  status: "active" | "completed";
}
