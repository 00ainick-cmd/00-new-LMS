'use client';

import { useState } from 'react';
import {
  Building2,
  Users,
  Palette,
  GraduationCap,
  Mail,
  ChevronRight,
  ChevronLeft,
  Check,
  Upload,
  FileText,
  AlertCircle,
  Trash2,
  Plus
} from 'lucide-react';

interface OnboardingData {
  companyName: string;
  part145Number: string;
  address: string;
  phone: string;
  email: string;
  primaryColor: string;
  secondaryColor: string;
  logo: string | null;
  importedUsers: Array<{
    firstName: string;
    lastName: string;
    email: string;
    department: string;
    role: string;
  }>;
  trainingPaths: Array<{
    name: string;
    isRequired: boolean;
    assignToAll: boolean;
  }>;
  welcomeSubject: string;
  welcomeMessage: string;
}

const steps = [
  { id: 1, name: 'Company Profile', icon: Building2 },
  { id: 2, name: 'Import Users', icon: Users },
  { id: 3, name: 'Branding', icon: Palette },
  { id: 4, name: 'Training Paths', icon: GraduationCap },
  { id: 5, name: 'Welcome Email', icon: Mail },
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [data, setData] = useState<OnboardingData>({
    companyName: '',
    part145Number: '',
    address: '',
    phone: '',
    email: '',
    primaryColor: '#2563eb',
    secondaryColor: '#00ff88',
    logo: null,
    importedUsers: [],
    trainingPaths: [
      { name: 'Part 145 Fundamentals', isRequired: true, assignToAll: true },
      { name: 'Human Factors Training', isRequired: true, assignToAll: true },
    ],
    welcomeSubject: 'Welcome to {{company_name}} Training Platform',
    welcomeMessage: `Hello {{first_name}},

Welcome to the {{company_name}} training platform! Your account has been created and you're ready to begin your training journey.

Your login credentials:
- Email: {{email}}
- Temporary Password: {{temp_password}}

Please log in and change your password within 24 hours.

Required training paths have been assigned to you. Complete them by their due dates to maintain compliance.

If you have any questions, contact your training administrator.

Best regards,
{{company_name}} Training Team`,
  });

  const [csvPreview, setCsvPreview] = useState<string[][]>([]);
  const [importErrors, setImportErrors] = useState<string[]>([]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      const rows = text.split('\n').map(row => row.split(',').map(cell => cell.trim()));

      if (rows.length > 1) {
        setCsvPreview(rows.slice(0, 6)); // Show header + 5 rows
        const users = rows.slice(1).filter(row => row.length >= 3).map(row => ({
          firstName: row[0] || '',
          lastName: row[1] || '',
          email: row[2] || '',
          department: row[3] || '',
          role: row[4] || 'employee',
        }));
        setData(prev => ({ ...prev, importedUsers: users }));
        setImportErrors([]);
      }
    };
    reader.readAsText(file);
  };

  const addTrainingPath = () => {
    setData(prev => ({
      ...prev,
      trainingPaths: [...prev.trainingPaths, { name: '', isRequired: false, assignToAll: false }]
    }));
  };

  const removeTrainingPath = (index: number) => {
    setData(prev => ({
      ...prev,
      trainingPaths: prev.trainingPaths.filter((_, i) => i !== index)
    }));
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    // In a real app, this would submit to API
    alert('Onboarding complete! Redirecting to dashboard...');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-8 py-6">
          <h1 className="text-2xl font-bold text-gray-900">Company Onboarding</h1>
          <p className="text-gray-600">Set up your training platform in just a few steps</p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="max-w-4xl mx-auto px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    currentStep > step.id
                      ? 'bg-green-500 text-white'
                      : currentStep === step.id
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {currentStep > step.id ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <step.icon className="w-5 h-5" />
                  )}
                </div>
                <span
                  className={`text-xs mt-2 ${
                    currentStep >= step.id ? 'text-gray-900 font-medium' : 'text-gray-500'
                  }`}
                >
                  {step.name}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`w-16 h-0.5 mx-2 ${
                    currentStep > step.id ? 'bg-green-500' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="card">
          {/* Step 1: Company Profile */}
          {currentStep === 1 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Company Profile</h2>
              <div className="space-y-4">
                <div>
                  <label className="label">Company Name *</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="SkyTech Aviation Services"
                    value={data.companyName}
                    onChange={(e) => setData(prev => ({ ...prev, companyName: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="label">Part 145 Certificate Number *</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="EASA.145.1234"
                    value={data.part145Number}
                    onChange={(e) => setData(prev => ({ ...prev, part145Number: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="label">Address</label>
                  <textarea
                    className="input h-20"
                    placeholder="123 Aviation Way, Phoenix, AZ 85001"
                    value={data.address}
                    onChange={(e) => setData(prev => ({ ...prev, address: e.target.value }))}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Phone</label>
                    <input
                      type="tel"
                      className="input"
                      placeholder="+1 (555) 123-4567"
                      value={data.phone}
                      onChange={(e) => setData(prev => ({ ...prev, phone: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="label">Email</label>
                    <input
                      type="email"
                      className="input"
                      placeholder="training@company.com"
                      value={data.email}
                      onChange={(e) => setData(prev => ({ ...prev, email: e.target.value }))}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Import Users */}
          {currentStep === 2 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Import Users</h2>
              <div className="space-y-6">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-2">Upload a CSV file with employee data</p>
                  <p className="text-xs text-gray-500 mb-4">
                    Format: First Name, Last Name, Email, Department, Role
                  </p>
                  <label className="btn-primary cursor-pointer inline-block">
                    <input
                      type="file"
                      accept=".csv"
                      className="hidden"
                      onChange={handleFileUpload}
                    />
                    Choose File
                  </label>
                </div>

                {csvPreview.length > 0 && (
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Preview</h3>
                    <div className="overflow-x-auto border border-gray-200 rounded-lg">
                      <table className="min-w-full">
                        <thead>
                          <tr className="bg-gray-50">
                            {csvPreview[0].map((header, i) => (
                              <th key={i} className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {csvPreview.slice(1).map((row, i) => (
                            <tr key={i} className="border-t border-gray-200">
                              {row.map((cell, j) => (
                                <td key={j} className="px-4 py-2 text-sm text-gray-900">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">
                      {data.importedUsers.length} users ready to import
                    </p>
                  </div>
                )}

                {importErrors.length > 0 && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-red-800">Import Errors</h4>
                        <ul className="text-sm text-red-700 mt-1 list-disc list-inside">
                          {importErrors.map((error, i) => (
                            <li key={i}>{error}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-medium text-gray-900 mb-2">CSV Template</h4>
                  <p className="text-sm text-gray-600 mb-3">
                    Download our template to ensure correct formatting
                  </p>
                  <button className="btn-secondary text-sm flex items-center gap-2">
                    <FileText className="w-4 h-4" />
                    Download Template
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Branding */}
          {currentStep === 3 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Custom Branding</h2>
              <div className="space-y-6">
                <div>
                  <label className="label">Company Logo</label>
                  <div className="flex items-center gap-4">
                    <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                      {data.logo ? (
                        <img src={data.logo} alt="Logo" className="max-w-full max-h-full" />
                      ) : (
                        <Building2 className="w-8 h-8 text-gray-400" />
                      )}
                    </div>
                    <div>
                      <label className="btn-secondary cursor-pointer inline-block">
                        <input type="file" accept="image/*" className="hidden" />
                        Upload Logo
                      </label>
                      <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 2MB</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="label">Primary Color</label>
                    <div className="flex items-center gap-3">
                      <input
                        type="color"
                        className="w-12 h-12 rounded-lg cursor-pointer border border-gray-300"
                        value={data.primaryColor}
                        onChange={(e) => setData(prev => ({ ...prev, primaryColor: e.target.value }))}
                      />
                      <input
                        type="text"
                        className="input flex-1"
                        value={data.primaryColor}
                        onChange={(e) => setData(prev => ({ ...prev, primaryColor: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="label">Accent Color (Arcade)</label>
                    <div className="flex items-center gap-3">
                      <input
                        type="color"
                        className="w-12 h-12 rounded-lg cursor-pointer border border-gray-300"
                        value={data.secondaryColor}
                        onChange={(e) => setData(prev => ({ ...prev, secondaryColor: e.target.value }))}
                      />
                      <input
                        type="text"
                        className="input flex-1"
                        value={data.secondaryColor}
                        onChange={(e) => setData(prev => ({ ...prev, secondaryColor: e.target.value }))}
                      />
                    </div>
                  </div>
                </div>

                {/* Preview */}
                <div>
                  <label className="label">Preview</label>
                  <div className="border border-gray-200 rounded-lg p-6 bg-white">
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: data.primaryColor }}
                      >
                        <Building2 className="w-6 h-6 text-white" />
                      </div>
                      <span className="font-semibold text-gray-900">
                        {data.companyName || 'Your Company'}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        className="py-2 px-4 rounded-lg text-white font-medium"
                        style={{ backgroundColor: data.primaryColor }}
                      >
                        Primary Button
                      </button>
                      <div
                        className="py-2 px-4 rounded-lg font-mono font-bold"
                        style={{ color: data.secondaryColor }}
                      >
                        1,234 XP
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Training Paths */}
          {currentStep === 4 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Training Path Configuration</h2>
              <div className="space-y-4">
                {data.trainingPaths.map((path, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start gap-4">
                      <div className="flex-1 space-y-3">
                        <input
                          type="text"
                          className="input"
                          placeholder="Training path name..."
                          value={path.name}
                          onChange={(e) => {
                            const newPaths = [...data.trainingPaths];
                            newPaths[index].name = e.target.value;
                            setData(prev => ({ ...prev, trainingPaths: newPaths }));
                          }}
                        />
                        <div className="flex items-center gap-4">
                          <label className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              className="rounded"
                              checked={path.isRequired}
                              onChange={(e) => {
                                const newPaths = [...data.trainingPaths];
                                newPaths[index].isRequired = e.target.checked;
                                setData(prev => ({ ...prev, trainingPaths: newPaths }));
                              }}
                            />
                            <span className="text-sm text-gray-700">Required for compliance</span>
                          </label>
                          <label className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              className="rounded"
                              checked={path.assignToAll}
                              onChange={(e) => {
                                const newPaths = [...data.trainingPaths];
                                newPaths[index].assignToAll = e.target.checked;
                                setData(prev => ({ ...prev, trainingPaths: newPaths }));
                              }}
                            />
                            <span className="text-sm text-gray-700">Assign to all employees</span>
                          </label>
                        </div>
                      </div>
                      <button
                        onClick={() => removeTrainingPath(index)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
                <button
                  onClick={addTrainingPath}
                  className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-primary-500 hover:text-primary-600 transition-colors flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add Training Path
                </button>
              </div>
            </div>
          )}

          {/* Step 5: Welcome Email */}
          {currentStep === 5 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Welcome Email Customization</h2>
              <div className="space-y-4">
                <div>
                  <label className="label">Email Subject</label>
                  <input
                    type="text"
                    className="input"
                    value={data.welcomeSubject}
                    onChange={(e) => setData(prev => ({ ...prev, welcomeSubject: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="label">Email Body</label>
                  <textarea
                    className="input h-64 font-mono text-sm"
                    value={data.welcomeMessage}
                    onChange={(e) => setData(prev => ({ ...prev, welcomeMessage: e.target.value }))}
                  />
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-medium text-gray-900 mb-2">Available Variables</h4>
                  <div className="flex flex-wrap gap-2">
                    {['{{first_name}}', '{{last_name}}', '{{email}}', '{{company_name}}', '{{temp_password}}'].map(variable => (
                      <code key={variable} className="px-2 py-1 bg-gray-200 rounded text-xs">
                        {variable}
                      </code>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={prevStep}
              disabled={currentStep === 1}
              className={`btn-secondary flex items-center gap-2 ${
                currentStep === 1 ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>
            {currentStep < steps.length ? (
              <button onClick={nextStep} className="btn-primary flex items-center gap-2">
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button onClick={handleComplete} className="btn-arcade flex items-center gap-2">
                Complete Setup
                <Check className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
