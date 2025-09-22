import React, { useState } from 'react';
import { ChevronRight, ChevronDown, Users, Clock, CheckCircle, AlertCircle, Star, FileText, Phone, Video, UserCheck } from 'lucide-react';

const RecruitmentProcess = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [expandedSections, setExpandedSections] = useState({});

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const steps = [
    {
      title: "Définition du Besoin",
      duration: "1-2 jours",
      responsible: "Manager + RH",
      color: "bg-blue-500",
      icon: <FileText className="w-5 h-5" />,
      tasks: [
        "Fiche de poste détaillée avec compétences techniques",
        "Budget et niveau de séniorité requis",
        "Timeline de recrutement",
        "Composition du panel d'évaluateurs"
      ]
    },
    {
      title: "Sourcing & Présélection",
      duration: "5-7 jours",
      responsible: "RH + Chasseurs",
      color: "bg-green-500",
      icon: <Users className="w-5 h-5" />,
      tasks: [
        "Publication sur job boards spécialisés",
        "Approche directe (LinkedIn, réseau)",
        "Pré-qualification téléphonique (30min)",
        "Vérification des références rapide"
      ]
    },
    {
      title: "Entretien RH",
      duration: "45-60 min",
      responsible: "RH Business Partner",
      color: "bg-purple-500",
      icon: <Phone className="w-5 h-5" />,
      tasks: [
        "Motivations et projet professionnel",
        "Adéquation culturelle et valeurs",
        "Conditions de rémunération",
        "Présentation de l'entreprise et du poste"
      ]
    },
    {
      title: "Entretien Technique",
      duration: "90 min",
      responsible: "Manager + Senior",
      color: "bg-orange-500",
      icon: <Video className="w-5 h-5" />,
      tasks: [
        "Étude de cas métier (45min)",
        "Questions techniques approfondies",
        "Simulation de présentation client",
        "Évaluation des soft skills"
      ]
    },
    {
      title: "Entretien Final",
      duration: "45 min",
      responsible: "Directeur/Associé",
      color: "bg-red-500",
      icon: <UserCheck className="w-5 h-5" />,
      tasks: [
        "Vision stratégique et leadership",
        "Développement commercial",
        "Management d'équipe",
        "Négociation finale si validation"
      ]
    },
    {
      title: "Décision & Onboarding",
      duration: "2-3 jours",
      responsible: "Équipe complète",
      color: "bg-indigo-500",
      icon: <CheckCircle className="w-5 h-5" />,
      tasks: [
        "Synthèse des évaluations",
        "Prise de références approfondies",
        "Négociation et signature",
        "Plan d'intégration personnalisé"
      ]
    }
  ];

  const evaluationCriteria = {
    technique: [
      { criteria: "Expertise métier", weight: "25%", description: "Connaissance sectorielle et méthodologies" },
      { criteria: "Capacité d'analyse", weight: "20%", description: "Structuration et résolution de problèmes" },
      { criteria: "Communication", weight: "20%", description: "Présentation et relation client" },
      { criteria: "Leadership", weight: "15%", description: "Management et développement d'équipe" },
      { criteria: "Business development", weight: "20%", description: "Approche commerciale et réseau" }
    ]
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Processus de Recrutement - Consultants Senior
        </h1>
        <p className="text-gray-600 mb-8">
          Cabinet de conseil - 135 consultants - Profils expérimentés
        </p>

        {/* Timeline Overview */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <Clock className="w-5 h-5 mr-2" />
            Timeline Global: 2-3 semaines
          </h2>
          <div className="flex overflow-x-auto gap-2 pb-4">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`flex-shrink-0 p-3 rounded-lg border-2 cursor-pointer transition-all ${
                  activeStep === index
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
                onClick={() => setActiveStep(index)}
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className={`p-2 ${step.color} text-white rounded-full`}>
                    {step.icon}
                  </div>
                  <span className="font-medium text-sm">{step.title}</span>
                </div>
                <p className="text-xs text-gray-500">{step.duration}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Step View */}
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-semibold mb-4 flex items-center">
              <div className={`p-2 ${steps[activeStep].color} text-white rounded-full mr-3`}>
                {steps[activeStep].icon}
              </div>
              {steps[activeStep].title}
            </h3>
            
            <div className="bg-gray-50 p-4 rounded-lg mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium">Durée:</span>
                <span className="text-blue-600">{steps[activeStep].duration}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium">Responsable:</span>
                <span className="text-green-600">{steps[activeStep].responsible}</span>
              </div>
            </div>

            <h4 className="font-semibold mb-3">Actions à réaliser:</h4>
            <ul className="space-y-2">
              {steps[activeStep].tasks.map((task, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{task}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Evaluation Grid */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Grille d'Évaluation Senior</h3>
            <div className="bg-white border rounded-lg">
              {evaluationCriteria.technique.map((item, index) => (
                <div key={index} className="p-4 border-b last:border-b-0">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-medium">{item.criteria}</span>
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                      {item.weight}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                  <div className="flex gap-1 mt-2">
                    {[1,2,3,4,5].map((star) => (
                      <Star key={star} className="w-4 h-4 text-gray-300 hover:text-yellow-400 cursor-pointer" />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Stats */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-lg">
                <h4 className="font-semibold">Taux de Conversion</h4>
                <p className="text-2xl font-bold">15-20%</p>
                <p className="text-sm opacity-90">CV → Embauche</p>
              </div>
              <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 rounded-lg">
                <h4 className="font-semibold">Coût par Recrutement</h4>
                <p className="text-2xl font-bold">8-12K€</p>
                <p className="text-sm opacity-90">Senior consultant</p>
              </div>
            </div>
          </div>
        </div>

        {/* Key Success Factors */}
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="flex items-center text-lg font-semibold mb-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 mr-2" />
            Facteurs Clés de Succès
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <h4 className="font-medium text-yellow-800">Réactivité</h4>
              <p className="text-sm text-yellow-700">Réponse sous 48h maximum, les seniors ont plusieurs opportunités</p>
            </div>
            <div>
              <h4 className="font-medium text-yellow-800">Expérience candidat</h4>
              <p className="text-sm text-yellow-700">Process fluide, communication transparente, feedback constructif</p>
            </div>
            <div>
              <h4 className="font-medium text-yellow-800">Évaluation objective</h4>
              <p className="text-sm text-yellow-700">Grilles standardisées, cas pratiques, références vérifiées</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecruitmentProcess;