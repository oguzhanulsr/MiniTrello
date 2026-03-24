export type ColumnId = "todo" | "in-progress" | "done";

export type Task = {
  id: number;
  title: string;
  description?: string;
  tag?: string;
  status: ColumnId;
};

export type Column = {
  id: ColumnId;
  title: string;
  accentColor: string;
};

export type Board = {
  id: string;
  title: string;
  description?: string;
  columns: Column[];
  tasks: Task[];
};

export const mockBoardData: Board = {
  id: "mini-trello-board-1",
  title: "Hafta 2 · Sistem Tasarımı",
  description:
    "Kanban panosu üzerinde akışları ve veri modelini tasarlamak için örnek görevler.",
  columns: [
    {
      id: "todo",
      title: "To Do",
      accentColor: "#4f46e5",
    },
    {
      id: "in-progress",
      title: "In Progress",
      accentColor: "#f97316",
    },
    {
      id: "done",
      title: "Done",
      accentColor: "#22c55e",
    },
  ],
  tasks: [
    {
      id: 1,
      title: "Kullanıcı akışını tasarla",
      description:
        "Board, sütun ve kart etkileşimleri için temel akış diyagramını çıkar.",
      tag: "UX",
      status: "todo",
    },
    {
      id: 2,
      title: "Veri modeli taslağı",
      description:
        "Board, column, card ve user ilişkilerini ER diyagramında modelle.",
      tag: "Architecture",
      status: "todo",
    },
    {
      id: 3,
      title: "Kanban arayüz prototipi",
      description: "Dark tema, kart gölgeleri ve responsive grid yapısını ayarla.",
      tag: "UI",
      status: "in-progress",
    },
    {
      id: 4,
      title: "Task durum geçiş kuralları",
      description:
        "To Do → In Progress → Done geçişlerini ve geri alma senaryolarını tanımla.",
      tag: "Rules",
      status: "in-progress",
    },
    {
      id: 5,
      title: "Next.js & Tailwind kurulumu",
      description:
        "Proje iskeletini oluştur, Tailwind ve temel lint ayarlarını yapılandır.",
      tag: "Setup",
      status: "done",
    },
    {
      id: 6,
      title: "Mock veri katmanını hazırla",
      description:
        "Gerçek API öncesi için tipleri ve mock board verisini oluştur.",
      tag: "Data",
      status: "done",
    },
  ],
};

