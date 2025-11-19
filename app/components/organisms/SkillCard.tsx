// app/components/organisms/SkillCard.tsx
import React from 'react';
import { BookOpen, MapPin, Clock, ArrowLeftRight } from 'lucide-react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Avatar } from '../ui/avatar';
import type { SkillWithUser } from '@/lib/interfaces';

export interface SkillCardProps {
  skill: SkillWithUser;
  onInteract: (skillId: string) => void;
}

export const SkillCard: React.FC<SkillCardProps> = ({ skill, onInteract }) => {
  const categoryColors: Record<string, string> = {
    Music: 'bg-indigo-600',
    Technology: 'bg-orange-500',
    'Art & Design': 'bg-green-500',
    Language: 'bg-purple-600',
    'Cooking & Culinary': 'bg-red-500',
    'Sports & Fitness': 'bg-blue-600',
    'Business & Finance': 'bg-yellow-600',
    'Photography & Video': 'bg-pink-600',
    'Writing & Literature': 'bg-cyan-600',
    'Health & Wellness': 'bg-teal-600',
    'Crafts & DIY': 'bg-amber-600',
    'Dance & Performance': 'bg-rose-600',
    'Science & Math': 'bg-violet-600',
    'Gaming & Esports': 'bg-fuchsia-600',
    Other: 'bg-gray-600'
  };

  return (
    <Card className="p-6" hover>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="neutral">
            <span className={`inline-block w-2 h-2 rounded-full ${categoryColors[skill.category]} mr-1`}></span>
            {skill.category}
          </Badge>
          <Badge variant={skill.type === 'offer' ? 'primary' : 'secondary'}>
            {skill.type === 'offer' ? 'Offering' : 'Seeking'}
          </Badge>
        </div>
        <div className="bg-gray-50 p-2 rounded-lg">
          <BookOpen size={20} className="text-gray-600" />
        </div>
      </div>

      {/* Content */}
      <h3 className="text-lg font-bold text-gray-900 mb-2">{skill.title}</h3>
      <p className="text-sm text-gray-600 mb-4 line-clamp-3">{skill.description}</p>

      {/* Details */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <MapPin size={14} className="flex-shrink-0" />
          <span>{skill.mode}{skill.location ? ` • ${skill.location}` : ''}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <Clock size={14} className="flex-shrink-0" />
          <span>{skill.availability}</span>
        </div>
        {skill.exchange && (
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <ArrowLeftRight size={14} className="flex-shrink-0" />
            <span className="line-clamp-1">{skill.exchange}</span>
          </div>
        )}
      </div>

      {/* User Info */}
      <div className="flex items-center gap-3 mb-4 pt-4 border-t border-gray-100">
        <Avatar
          src={skill.user.avatar}
          fallback={skill.user.displayName.substring(0, 2).toUpperCase()}
          bgColor={skill.user.avatarBg}
          size="md"
        />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-gray-900 truncate">
            {skill.user.displayName}
          </p>
        </div>
      </div>

      {/* Action Button */}
      <Button
        variant={skill.type === 'offer' ? 'primary' : 'secondary'}
        className="w-full"
        onClick={() => onInteract(skill.id)}
      >
        {skill.type === 'offer' ? '📚 Learn This' : '🤝 I Can Teach'}
      </Button>
    </Card>
  );
};