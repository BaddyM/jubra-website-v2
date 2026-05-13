import b1 from "@/assets/blog-1.jpg";
import b2 from "@/assets/blog-2.jpg";
import b3 from "@/assets/blog-3.jpg";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  body: string[];
  cover: string;
  date: string;
  author: string;
  readMinutes: number;
}

export const posts: BlogPost[] = [
  {
    slug: "early-literacy-baby-class",
    title: "Early Literacy: Setting Up Baby Class Learners for Success",
    excerpt:
      "Practical, screen-free activities parents can use at home to build letter recognition and a love for reading.",
    cover: b1,
    date: "2025-04-12",
    author: "Jubra Editorial",
    readMinutes: 5,
    body: [
      "The first three years of school shape a child's relationship with learning. At Baby Class level, the goal is not to push children to read fluently but to help them recognise that letters carry meaning.",
      "Start with the child's name. Children are intrinsically motivated to identify the letters that make up their own name. Practise tracing it, spotting it on packaging, and singing it.",
      "Read together every single day. Even ten minutes of shared reading builds vocabulary faster than any worksheet. Choose stories with rich pictures and ask your child to predict what happens next.",
      "Use our ABC Picture Workbook alongside everyday play. Worksheets are most powerful when they reinforce something the child has already encountered in real life.",
    ],
  },
  {
    slug: "primary-math-confidence",
    title: "Building Math Confidence from P1 to P5",
    excerpt:
      "Why daily short practice beats weekend marathons, and how to use workbooks without burning your child out.",
    cover: b2,
    date: "2025-03-28",
    author: "Jubra Editorial",
    readMinutes: 6,
    body: [
      "Maths anxiety usually starts around P3 when concepts become more abstract. The fix is consistency, not intensity.",
      "Aim for 15-20 focused minutes a day rather than long weekend sessions. Short, regular practice helps the brain consolidate skills.",
      "Always start with a problem your child can solve. Confidence first, challenge second. Our P1-P5 workbooks are deliberately structured this way.",
      "Celebrate effort over speed. A child who stays with a hard problem for ten minutes is learning more than one who answers ten easy questions in two minutes.",
    ],
  },
  {
    slug: "holiday-without-regression",
    title: "How to Use the Holidays Without Academic Regression",
    excerpt:
      "A simple weekly rhythm that keeps your child sharp without turning the holidays into another term.",
    cover: b3,
    date: "2025-03-10",
    author: "Jubra Editorial",
    readMinutes: 4,
    body: [
      "Children should rest during the holidays. They should also keep their brains lightly engaged so they don't lose two weeks of progress when school resumes.",
      "We recommend a 3-2-2 rhythm: 3 days of light academic work, 2 days of practical learning (cooking, building, gardening), and 2 days of pure play.",
      "Our Holiday Packages are designed for this rhythm. Each day's task takes 30-45 minutes and ends with a small reward sticker.",
      "Most importantly, talk to your child about what they did each day. Reflection turns activity into actual learning.",
    ],
  },
  {
    slug: "ple-prep-for-parents",
    title: "PLE Preparation: A Parent's Calm Guide",
    excerpt: "How to support your P7 candidate without adding pressure that hurts performance.",
    cover: b2,
    date: "2025-02-22",
    author: "Jubra Editorial",
    readMinutes: 7,
    body: [
      "P7 is intense, but the children who perform best are usually the ones whose parents stayed calm.",
      "Set up a predictable revision routine. Same time, same place, same length. Predictability conserves the mental energy needed for actual studying.",
      "Use mock exams strategically. Three full mocks under timed conditions teach more than ten untimed practice sets.",
      "Sleep is non-negotiable. A well-rested brain recalls 30-40% more on exam day than a tired one.",
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
