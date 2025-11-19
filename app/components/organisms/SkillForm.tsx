// app/components/organisms/SkillForm.tsx
import React, { useState } from 'react';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Select } from '../ui/select';
import { Button } from '../ui/button';
import type { SkillFormData, SkillCategory } from '@/lib/interfaces';

export interface SkillFormProps {
  type: 'offer' | 'request';
  onSubmit: (data: SkillFormData) => void;
  onCancel: () => void;
}

export const SkillForm: React.FC<SkillFormProps> = ({ type, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<SkillFormData>({
    skillName: '',
    category: '',
    description: '',
    mode: '',
    location: '',
    availability: '',
    exchange: '',
    contact: '',
    notes: ''
  });

  const categories: SkillCategory[] = [
    'Music', 'Technology', 'Art & Design', 'Language', 'Cooking & Culinary',
    'Sports & Fitness', 'Business & Finance', 'Photography & Video',
    'Writing & Literature', 'Health & Wellness', 'Crafts & DIY',
    'Dance & Performance', 'Science & Math', 'Gaming & Esports', 'Other'
  ];

  const handleSubmit = () => {
    onSubmit(formData);
  };

  return (
    <div className="space-y-4">
      <Input
        label="Skill Name / Title *"
        placeholder={`e.g., ${type === 'offer' ? 'Beginner Guitar Lessons' : 'Python Programming'}`}
        value={formData.skillName}
        onChange={(e) => setFormData({ ...formData, skillName: e.target.value })}
      />

      <Select
        label="Skill Category *"
        options={[
          { value: '', label: 'Select a category' },
          ...categories.map(cat => ({ value: cat, label: cat }))
        ]}
        value={formData.category}
        onChange={(e) => setFormData({ ...formData, category: e.target.value as SkillCategory })}
      />

      <Textarea
        label="Description / Details *"
        placeholder={`Describe what you ${type === 'offer' ? 'will teach' : 'want to learn'}...`}
        rows={4}
        value={formData.description}
        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
      />

      <Select
        label={`${type === 'offer' ? 'Teaching' : 'Learning'} Mode *`}
        options={[
          { value: '', label: 'Select mode' },
          { value: 'online', label: 'Online (Zoom, Meet)' },
          { value: 'in-person', label: 'In-person' },
          { value: 'either', label: 'Either' }
        ]}
        value={formData.mode}
        onChange={(e) => setFormData({ ...formData, mode: e.target.value as any })}
      />

      <Input
        label="Location (if in-person)"
        placeholder="e.g., Olongapo City, Subic"
        value={formData.location}
        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
      />

      <Input
        label="Availability / Schedule *"
        placeholder="e.g., Weekends only, Weekdays after 5 PM"
        value={formData.availability}
        onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
      />

      <Input
        label={`Exchange ${type === 'offer' ? 'Request' : 'Offer'} (Optional)`}
        placeholder={`e.g., I'd like to learn ${type === 'offer' ? 'video editing or cooking' : 'Photoshop or English grammar'}`}
        value={formData.exchange}
        onChange={(e) => setFormData({ ...formData, exchange: e.target.value })}
      />

      <Select
        label="Contact Preference *"
        options={[
          { value: '', label: 'Select preference' },
          { value: 'in-app', label: 'In-app chat' },
          { value: 'email', label: 'Email' }
        ]}
        value={formData.contact}
        onChange={(e) => setFormData({ ...formData, contact: e.target.value as any })}
      />

      <Textarea
        label="Additional Notes"
        placeholder="Any extra information..."
        rows={3}
        value={formData.notes}
        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
      />

      <div className="flex gap-3 pt-4">
        <Button variant="outline" className="flex-1" onClick={onCancel}>
          Cancel
        </Button>
        <Button 
          variant={type === 'offer' ? 'primary' : 'secondary'}
          className="flex-1"
          onClick={handleSubmit}
        >
          Post {type === 'offer' ? 'Offer' : 'Request'}
        </Button>
      </div>
    </div>
  );
};