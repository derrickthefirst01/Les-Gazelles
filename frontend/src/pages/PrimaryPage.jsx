import { BookOpen, Calculator, GraduationCap, Lightbulb, UserRound } from 'lucide-react';
import LevelDetailPage from './LevelDetailPage';

const AREAS = [
  {
    icon: BookOpen,
    title: 'Literacy',
    text: 'Reading, writing, listening and speaking developed with regular practice and encouragement.',
  },
  {
    icon: Calculator,
    title: 'Numeracy',
    text: 'Number confidence and problem-solving skills built through clear, structured learning.',
  },
  {
    icon: GraduationCap,
    title: 'Academic development',
    text: 'A broad primary foundation that prepares children for the next stage of their education.',
  },
  {
    icon: Lightbulb,
    title: 'Critical thinking',
    text: 'Children learn to ask questions, explain their thinking and approach problems thoughtfully.',
  },
  {
    icon: UserRound,
    title: 'Personal growth',
    text: 'Responsibility, resilience and confidence developed alongside academic progress.',
  },
];

export default function PrimaryPage() {
  return (
    <LevelDetailPage
      code="PR"
      label="Primary"
      title="Learning today. Leading tomorrow."
      intro="Supporting children as they develop knowledge, curiosity, confidence and the academic skills they need to keep growing."
      headline="Building independence, one learner at a time."
      paragraphs={[
        'Our primary stage builds on the foundations of early learning. Children are supported to become more independent, take responsibility for their work and engage with ideas in greater depth.',
        'Literacy and numeracy sit at the heart of the programme, alongside opportunities to think critically, work with others and grow in confidence.',
        'The school will share its current primary programme, class arrangements and reporting practices directly with families when you enquire.',
      ]}
      highlights={[
        'Literacy',
        'Numeracy',
        'Academic development',
        'Critical thinking',
        'Personal growth',
      ]}
      areas={AREAS}
      support={[
        {
          title: 'Clear expectations',
          text: 'Children understand what they are learning and how effort contributes to progress.',
        },
        {
          title: 'Encouragement to try',
          text: 'Mistakes are treated as part of learning, with guidance towards the next step.',
        },
        {
          title: 'Family communication',
          text: 'The school keeps an open line with families about how each child is doing.',
        },
      ]}
      photoCategory="Primary"
      fallbackIndex={3}
      otherLevel={{ label: 'Pre-Primary', href: '/pre-primary/' }}
    />
  );
}
