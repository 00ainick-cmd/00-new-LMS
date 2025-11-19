'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { v4 as uuidv4 } from 'uuid';
import { Plus, Trash2, Save, Image as ImageIcon, ChevronDown, ChevronUp } from 'lucide-react';
import { QuestionType, POINT_VALUES } from '@/types';

interface Answer {
  id: string;
  text: string;
  isCorrect: boolean;
}

interface Question {
  id: string;
  text: string;
  type: QuestionType;
  pointValue: number;
  imageUrl: string;
  explanation: string;
  answers: Answer[];
}

interface Category {
  id: string;
  name: string;
  order: number;
  questions: Question[];
  isExpanded: boolean;
}

interface AssessmentForm {
  title: string;
  description: string;
  trainingModule: string;
  badgeThreshold: number;
  badgeName: string;
  badgeImage: string;
  categories: Category[];
}

export default function CreateAssessmentPage() {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [form, setForm] = useState<AssessmentForm>({
    title: '',
    description: '',
    trainingModule: '',
    badgeThreshold: 60,
    badgeName: '',
    badgeImage: '',
    categories: [],
  });

  // Create empty question with default values
  const createEmptyQuestion = (pointValue: number): Question => ({
    id: uuidv4(),
    text: '',
    type: 'multiple_choice',
    pointValue,
    imageUrl: '',
    explanation: '',
    answers: [
      { id: uuidv4(), text: '', isCorrect: true },
      { id: uuidv4(), text: '', isCorrect: false },
      { id: uuidv4(), text: '', isCorrect: false },
      { id: uuidv4(), text: '', isCorrect: false },
    ],
  });

  // Create empty category with 5 questions
  const createEmptyCategory = (order: number): Category => ({
    id: uuidv4(),
    name: '',
    order,
    isExpanded: true,
    questions: POINT_VALUES.map(value => createEmptyQuestion(value)),
  });

  // Add category
  const addCategory = () => {
    if (form.categories.length >= 6) {
      alert('Maximum 6 categories allowed for Jeopardy board');
      return;
    }
    setForm({
      ...form,
      categories: [...form.categories, createEmptyCategory(form.categories.length)],
    });
  };

  // Remove category
  const removeCategory = (categoryId: string) => {
    setForm({
      ...form,
      categories: form.categories
        .filter(c => c.id !== categoryId)
        .map((c, i) => ({ ...c, order: i })),
    });
  };

  // Toggle category expansion
  const toggleCategory = (categoryId: string) => {
    setForm({
      ...form,
      categories: form.categories.map(c =>
        c.id === categoryId ? { ...c, isExpanded: !c.isExpanded } : c
      ),
    });
  };

  // Update category name
  const updateCategoryName = (categoryId: string, name: string) => {
    setForm({
      ...form,
      categories: form.categories.map(c =>
        c.id === categoryId ? { ...c, name } : c
      ),
    });
  };

  // Update question
  const updateQuestion = (categoryId: string, questionId: string, updates: Partial<Question>) => {
    setForm({
      ...form,
      categories: form.categories.map(c =>
        c.id === categoryId
          ? {
              ...c,
              questions: c.questions.map(q =>
                q.id === questionId ? { ...q, ...updates } : q
              ),
            }
          : c
      ),
    });
  };

  // Update answer
  const updateAnswer = (categoryId: string, questionId: string, answerId: string, updates: Partial<Answer>) => {
    setForm({
      ...form,
      categories: form.categories.map(c =>
        c.id === categoryId
          ? {
              ...c,
              questions: c.questions.map(q =>
                q.id === questionId
                  ? {
                      ...q,
                      answers: q.answers.map(a =>
                        a.id === answerId ? { ...a, ...updates } : a
                      ),
                    }
                  : q
              ),
            }
          : c
      ),
    });
  };

  // Set correct answer (for multiple choice)
  const setCorrectAnswer = (categoryId: string, questionId: string, answerId: string) => {
    setForm({
      ...form,
      categories: form.categories.map(c =>
        c.id === categoryId
          ? {
              ...c,
              questions: c.questions.map(q =>
                q.id === questionId
                  ? {
                      ...q,
                      answers: q.answers.map(a => ({
                        ...a,
                        isCorrect: a.id === answerId,
                      })),
                    }
                  : q
              ),
            }
          : c
      ),
    });
  };

  // Handle question type change
  const handleTypeChange = (categoryId: string, questionId: string, type: QuestionType) => {
    let answers: Answer[];

    switch (type) {
      case 'true_false':
        answers = [
          { id: uuidv4(), text: 'True', isCorrect: true },
          { id: uuidv4(), text: 'False', isCorrect: false },
        ];
        break;
      case 'short_answer':
        answers = [{ id: uuidv4(), text: '', isCorrect: true }];
        break;
      default:
        answers = [
          { id: uuidv4(), text: '', isCorrect: true },
          { id: uuidv4(), text: '', isCorrect: false },
          { id: uuidv4(), text: '', isCorrect: false },
          { id: uuidv4(), text: '', isCorrect: false },
        ];
    }

    updateQuestion(categoryId, questionId, { type, answers });
  };

  // Handle image upload
  const handleImageUpload = async (categoryId: string, questionId: string, file: File) => {
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        const { url } = await response.json();
        updateQuestion(categoryId, questionId, { imageUrl: url });
      }
    } catch (error) {
      console.error('Upload failed:', error);
    }
  };

  // Save assessment
  const saveAssessment = async () => {
    if (!form.title) {
      alert('Please enter an assessment title');
      return;
    }

    if (form.categories.length !== 6) {
      alert('Jeopardy requires exactly 6 categories');
      return;
    }

    // Validate all categories have names and questions
    for (const category of form.categories) {
      if (!category.name) {
        alert('All categories must have names');
        return;
      }
      for (const question of category.questions) {
        if (!question.text) {
          alert(`All questions must have text. Check category "${category.name}"`);
          return;
        }
      }
    }

    setIsSaving(true);

    try {
      const response = await fetch('/api/assessments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          isPublished: true,
          categories: form.categories.map(c => ({
            name: c.name,
            order: c.order,
            questions: c.questions.map(q => ({
              text: q.text,
              type: q.type,
              pointValue: q.pointValue,
              imageUrl: q.imageUrl || null,
              explanation: q.explanation || null,
              answers: q.answers.map(a => ({
                text: a.text,
                isCorrect: a.isCorrect,
              })),
            })),
          })),
        }),
      });

      if (response.ok) {
        const assessment = await response.json();
        router.push(`/assessment/${assessment.id}`);
      } else {
        alert('Failed to save assessment');
      }
    } catch (error) {
      console.error('Save failed:', error);
      alert('Failed to save assessment');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-jeopardy-gold font-jeopardy">
            Create Assessment
          </h1>
          <button
            onClick={saveAssessment}
            disabled={isSaving}
            className="jeopardy-button px-6 py-3 rounded-lg flex items-center gap-2"
          >
            <Save className="w-5 h-5" />
            {isSaving ? 'Saving...' : 'Save & Play'}
          </button>
        </div>

        {/* Basic Info */}
        <div className="bg-slate-800/50 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-bold text-white mb-4">Assessment Details</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Title *</label>
              <input
                type="text"
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
                className="admin-input w-full"
                placeholder="Assessment Title"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Training Module</label>
              <input
                type="text"
                value={form.trainingModule}
                onChange={e => setForm({ ...form, trainingModule: e.target.value })}
                className="admin-input w-full"
                placeholder="Associated training module"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm text-gray-400 mb-1">Description</label>
              <textarea
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
                className="admin-input w-full h-20"
                placeholder="Assessment description"
              />
            </div>
          </div>

          <h3 className="text-lg font-bold text-white mt-6 mb-3">Badge Settings</h3>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-1">Badge Name</label>
              <input
                type="text"
                value={form.badgeName}
                onChange={e => setForm({ ...form, badgeName: e.target.value })}
                className="admin-input w-full"
                placeholder="Badge name"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Score Threshold (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={form.badgeThreshold}
                onChange={e => setForm({ ...form, badgeThreshold: Number(e.target.value) })}
                className="admin-input w-full"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Badge Image URL</label>
              <input
                type="text"
                value={form.badgeImage}
                onChange={e => setForm({ ...form, badgeImage: e.target.value })}
                className="admin-input w-full"
                placeholder="/images/badge.png"
              />
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-white">
            Categories ({form.categories.length}/6)
          </h2>
          <button
            onClick={addCategory}
            disabled={form.categories.length >= 6}
            className="bg-blue-600 hover:bg-blue-500 disabled:bg-gray-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Category
          </button>
        </div>

        {form.categories.length === 0 && (
          <div className="bg-slate-800/50 rounded-lg p-8 text-center text-gray-400">
            <p>No categories yet. Add 6 categories to create a Jeopardy board.</p>
          </div>
        )}

        {form.categories.map((category, catIndex) => (
          <div key={category.id} className="bg-slate-800/50 rounded-lg mb-4 overflow-hidden">
            {/* Category Header */}
            <div className="flex items-center gap-4 p-4 border-b border-slate-700">
              <button
                onClick={() => toggleCategory(category.id)}
                className="text-gray-400 hover:text-white"
              >
                {category.isExpanded ? <ChevronUp /> : <ChevronDown />}
              </button>
              <span className="text-jeopardy-gold font-bold">#{catIndex + 1}</span>
              <input
                type="text"
                value={category.name}
                onChange={e => updateCategoryName(category.id, e.target.value)}
                className="admin-input flex-1"
                placeholder="Category Name"
              />
              <button
                onClick={() => removeCategory(category.id)}
                className="text-red-500 hover:text-red-400 p-2"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>

            {/* Questions */}
            {category.isExpanded && (
              <div className="p-4 space-y-4">
                {category.questions.map((question) => (
                  <div key={question.id} className="bg-slate-900/50 rounded-lg p-4">
                    <div className="flex items-center gap-4 mb-3">
                      <span className="text-jeopardy-gold font-bold text-lg">
                        ${question.pointValue}
                      </span>
                      <select
                        value={question.type}
                        onChange={e => handleTypeChange(category.id, question.id, e.target.value as QuestionType)}
                        className="admin-input"
                      >
                        <option value="multiple_choice">Multiple Choice</option>
                        <option value="true_false">True/False</option>
                        <option value="short_answer">Short Answer</option>
                      </select>
                    </div>

                    {/* Question Text */}
                    <textarea
                      value={question.text}
                      onChange={e => updateQuestion(category.id, question.id, { text: e.target.value })}
                      className="admin-input w-full mb-3"
                      placeholder="Question text (remember: Jeopardy questions are phrased as answers!)"
                      rows={2}
                    />

                    {/* Image Upload */}
                    <div className="flex items-center gap-2 mb-3">
                      <label className="cursor-pointer bg-slate-700 hover:bg-slate-600 text-white px-3 py-1.5 rounded flex items-center gap-2 text-sm">
                        <ImageIcon className="w-4 h-4" />
                        Upload Image
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={e => {
                            const file = e.target.files?.[0];
                            if (file) handleImageUpload(category.id, question.id, file);
                          }}
                        />
                      </label>
                      {question.imageUrl && (
                        <span className="text-sm text-green-400">Image uploaded</span>
                      )}
                    </div>

                    {/* Answers */}
                    <div className="space-y-2 mb-3">
                      {question.type === 'short_answer' ? (
                        <div>
                          <label className="text-sm text-gray-400">Correct Answer</label>
                          <input
                            type="text"
                            value={question.answers[0]?.text || ''}
                            onChange={e => updateAnswer(category.id, question.id, question.answers[0]?.id, { text: e.target.value })}
                            className="admin-input w-full"
                            placeholder="Expected answer"
                          />
                        </div>
                      ) : (
                        question.answers.map((answer, ansIndex) => (
                          <div key={answer.id} className="flex items-center gap-2">
                            <input
                              type="radio"
                              name={`correct-${question.id}`}
                              checked={answer.isCorrect}
                              onChange={() => setCorrectAnswer(category.id, question.id, answer.id)}
                              className="text-jeopardy-gold"
                            />
                            <input
                              type="text"
                              value={answer.text}
                              onChange={e => updateAnswer(category.id, question.id, answer.id, { text: e.target.value })}
                              className="admin-input flex-1"
                              placeholder={question.type === 'true_false'
                                ? answer.text
                                : `Answer ${ansIndex + 1}`
                              }
                              disabled={question.type === 'true_false'}
                            />
                          </div>
                        ))
                      )}
                    </div>

                    {/* Explanation */}
                    <div>
                      <label className="text-sm text-gray-400">Explanation (shown when answered incorrectly)</label>
                      <textarea
                        value={question.explanation}
                        onChange={e => updateQuestion(category.id, question.id, { explanation: e.target.value })}
                        className="admin-input w-full"
                        placeholder="Explanation for the correct answer"
                        rows={2}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
