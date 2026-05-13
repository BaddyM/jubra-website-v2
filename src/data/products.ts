import workbookImg from "@/assets/workbooks.jpg";
import examImg from "@/assets/exams.jpg";
import holidayImg from "@/assets/holiday.jpg";

export type ClassLevel =
  | "Baby Class"
  | "Middle Class"
  | "Top Class"
  | "P1"
  | "P2"
  | "P3"
  | "P4"
  | "P5"
  | "P6"
  | "P7";

export type ProductType = "Workbook" | "Exam" | "Holiday Package";

export interface Product {
  id: string;
  title: string;
  classLevel: ClassLevel;
  type: ProductType;
  subject: string;
  price: number;
  description: string;
  image: string;
  featured?: boolean;
}

const img = (t: ProductType) =>
  t === "Workbook" ? workbookImg : t === "Exam" ? examImg : holidayImg;

const make = (
  id: string,
  title: string,
  classLevel: ClassLevel,
  type: ProductType,
  subject: string,
  price: number,
  description: string,
  featured = false,
): Product => ({ id, title, classLevel, type, subject, price, description, image: img(type), featured });

export const products: Product[] = [
  // Pre-primary
  make("bc-abc", "ABC Picture Workbook", "Baby Class", "Workbook", "Literacy", 12000, "Bright illustrated alphabet workbook to build early letter recognition.", true),
  make("bc-numbers", "Counting 1-20 Workbook", "Baby Class", "Workbook", "Numeracy", 12000, "Hands-on counting practice with colorful objects."),
  make("mc-shapes", "Shapes & Colours Activity Book", "Middle Class", "Workbook", "Activities", 13000, "Fun activities exploring shapes, colours and patterns."),
  make("tc-reading", "Top Class Reading Reader", "Top Class", "Workbook", "Literacy", 14000, "Sight words and short sentences for emerging readers.", true),
  make("tc-holiday", "Top Class Holiday Fun Pack", "Top Class", "Holiday Package", "All-round", 25000, "Six weeks of guided holiday activities, stickers and rewards."),

  // P1 - P3
  make("p1-eng", "P1 English Workbook", "P1", "Workbook", "English", 18000, "Aligned to the Ugandan thematic curriculum for P1 learners."),
  make("p1-math", "P1 MTC Workbook", "P1", "Workbook", "Mathematics", 18000, "Number work, addition and basic problem solving."),
  make("p2-exam", "P2 End of Term Exams Set", "P2", "Exam", "All Subjects", 15000, "Termly exams with marking guides, ready to print."),
  make("p3-sst", "P3 Social Studies Workbook", "P3", "Workbook", "SST", 19000, "Map work, communities and our environment."),
  make("p3-holiday", "P3 Holiday Package", "P3", "Holiday Package", "All Subjects", 22000, "Daily activities across English, MTC, SST and Science.", true),

  // P4 - P5
  make("p4-sci", "P4 Science Workbook", "P4", "Workbook", "Science", 22000, "Topical exercises with diagrams and revision questions."),
  make("p4-exam", "P4 Beginning of Term Exams", "P4", "Exam", "All Subjects", 18000, "BOT exam papers with answer keys."),
  make("p5-math", "P5 MTC Workbook", "P5", "Workbook", "Mathematics", 24000, "Fractions, decimals, geometry and word problems."),
  make("p5-eng", "P5 English Workbook", "P5", "Workbook", "English", 24000, "Comprehension, composition and grammar drills.", true),
  make("p5-holiday", "P5 Holiday Mega Pack", "P5", "Holiday Package", "All Subjects", 30000, "Comprehensive 4-subject holiday revision pack."),

  // P6 - P7
  make("p6-sci", "P6 Science Workbook", "P6", "Workbook", "Science", 26000, "Full coverage of the P6 syllabus with experiments."),
  make("p6-sst", "P6 SST Workbook", "P6", "Workbook", "SST", 26000, "Maps, history, government and economics simplified."),
  make("p6-exam", "P6 End of Term Exams", "P6", "Exam", "All Subjects", 20000, "Standard EOT exams with comprehensive marking guides."),
  make("p7-math", "P7 MTC PLE Revision", "P7", "Workbook", "Mathematics", 30000, "PLE-focused revision questions and past paper drills.", true),
  make("p7-eng", "P7 English PLE Revision", "P7", "Workbook", "English", 30000, "Comprehension and composition mastery for PLE."),
  make("p7-sci", "P7 Science PLE Revision", "P7", "Workbook", "Science", 30000, "Topical and mixed PLE-style questions."),
  make("p7-sst", "P7 SST PLE Revision", "P7", "Workbook", "SST", 30000, "Targeted SST revision for PLE candidates."),
  make("p7-mock", "P7 Mock Exams Bundle", "P7", "Exam", "All Subjects", 35000, "Four mock exam sets simulating real PLE conditions.", true),
  make("p7-holiday", "P7 Holiday Intensive Package", "P7", "Holiday Package", "All Subjects", 45000, "Daily timetable, exercises and parent guide for PLE prep.", true),
];

export const classLevels: ClassLevel[] = [
  "Baby Class", "Middle Class", "Top Class",
  "P1", "P2", "P3", "P4", "P5", "P6", "P7",
];

export const productTypes: ProductType[] = ["Workbook", "Exam", "Holiday Package"];

export const getProduct = (id: string) => products.find((p) => p.id === id);
