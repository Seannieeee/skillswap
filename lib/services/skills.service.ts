import { collection, addDoc, query, where, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Skill, SkillFormData } from '@/interfaces/api.types';

export const createSkill = async (userId: string, data: SkillFormData): Promise<string> => {
  const skillRef = await addDoc(collection(db, 'skills'), {
    userId,
    ...data,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  });
  return skillRef.id;
};

export const getSkills = async (): Promise<Skill[]> => {
  const q = query(collection(db, 'skills'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Skill));
};