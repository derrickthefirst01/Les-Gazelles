import { Blocks, Compass, Palette, Sprout, Users } from 'lucide-react';
import LevelDetailPage from './LevelDetailPage';

const AREAS = [
  {
    icon: Sprout,
    title: 'Early childhood learning',
    text: 'A thoughtful introduction to school life, built around how young children learn best.',
  },
  {
    icon: Palette,
    title: 'Creativity',
    text: 'Art, music, stories and imaginative play give children ways to express ideas and feelings.',
  },
  {
    icon: Blocks,
    title: 'Foundation skills',
    text: 'Early language, listening, pre-number concepts and fine-motor skills developed step by step.',
  },
  {
    icon: Compass,
    title: 'Discovery',
    text: 'Time to explore, notice, ask questions and learn through hands-on experiences.',
  },
  {
    icon: Users,
    title: 'Social development',
    text: 'Sharing, routines, listening and forming friendships within a caring group.',
  },
];

export default function PrePrimaryPage() {
  return (
    <LevelDetailPage
      code="PPR"
      label="Pre-Primary"
      title="Small steps. Big beginnings."
      intro="An opportunity for young children to explore, discover, develop confidence and build strong foundations for lifelong learning."
      headline="Where curiosity becomes confidence."
      paragraphs={[
        'Our pre-primary stage welcomes young children into a warm, structured school day where learning feels like discovery. Care is taken to help each child settle, build routines and feel at home.',
        'Children are encouraged to explore their world through play, stories, creativity and guided activities. Teachers give time to listen, encourage effort and celebrate small steps.',
        'The school will share its current pre-primary arrangements, daily routine and class details directly with families when you enquire.',
      ]}
      highlights={[
        'Early childhood learning',
        'Creativity',
        'Foundation skills',
        'Discovery',
        'Social development',
      ]}
      areas={AREAS}
      support={[
        {
          title: 'A gentle start',
          text: 'Children are helped to settle into school routines with patience and reassurance.',
        },
        {
          title: 'Partnership with parents',
          text: 'Families are treated as partners and kept part of the conversation about their child.',
        },
        {
          title: 'Progress at each child’s pace',
          text: 'Encouragement and thoughtful guidance matter more than rushing young learners.',
        },
      ]}
      photoCategory="Pre-Primary"
      fallbackIndex={0}
      otherLevel={{ label: 'Primary', href: '/primary/' }}
    />
  );
}
