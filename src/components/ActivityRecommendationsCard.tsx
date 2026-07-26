import React from 'react';
import { Recommendation, ActivitySuitability } from '../types';
import {
  Compass,
  CheckCircle2,
  AlertTriangle,
  Info,
  ShieldAlert,
  Footprints,
  Bike,
  Utensils,
  Sparkles,
  Sun,
  CloudRain,
  Wind,
  ThermometerSnowflake,
  Flame,
  Cloud,
} from 'lucide-react';

interface ActivityRecommendationsCardProps {
  recommendations: Recommendation[];
  activities: ActivitySuitability[];
}

export const ActivityRecommendationsCard: React.FC<ActivityRecommendationsCardProps> = ({
  recommendations,
  activities,
}) => {
  if (recommendations.length === 0 && activities.length === 0) {
    return null;
  }

  // Render activity icon helper
  const renderActivityIcon = (iconName: string) => {
    switch (iconName) {
      case 'Footprints':
        return <Footprints className="w-5 h-5 text-blue-500" />;
      case 'Bike':
        return <Bike className="w-5 h-5 text-sky-500" />;
      case 'Utensils':
        return <Utensils className="w-5 h-5 text-amber-500" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-indigo-500" />;
      default:
        return <Compass className="w-5 h-5 text-blue-500" />;
    }
  };

  // Render type icon
  const renderTypeIcon = (type: Recommendation['type']) => {
    switch (type) {
      case 'sunny':
        return <Sun className="w-5 h-5 text-amber-500" />;
      case 'rain':
        return <CloudRain className="w-5 h-5 text-blue-500" />;
      case 'windy':
        return <Wind className="w-5 h-5 text-sky-500" />;
      case 'cold':
        return <ThermometerSnowflake className="w-5 h-5 text-cyan-500" />;
      case 'hot':
        return <Flame className="w-5 h-5 text-red-500" />;
      case 'cloudy':
        return <Cloud className="w-5 h-5 text-slate-500" />;
      default:
        return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  // Render severity styling
  const getSeverityStyle = (severity: Recommendation['severity']) => {
    switch (severity) {
      case 'success':
        return 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-100';
      case 'warning':
        return 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-100';
      case 'caution':
        return 'bg-orange-50 dark:bg-orange-950/40 border-orange-200 dark:border-orange-800 text-orange-900 dark:text-orange-100';
      case 'info':
      default:
        return 'bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800 text-blue-900 dark:text-blue-100';
    }
  };

  const getStatusBadge = (status: ActivitySuitability['status']) => {
    switch (status) {
      case 'Ideal':
        return 'bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-200 border-emerald-300';
      case 'Good':
        return 'bg-blue-100 dark:bg-blue-900/60 text-blue-800 dark:text-blue-200 border-blue-300';
      case 'Moderate':
        return 'bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200 border-amber-300';
      case 'Poor':
      case 'Unfavorable':
        return 'bg-rose-100 dark:bg-rose-900/60 text-rose-800 dark:text-rose-200 border-rose-300';
      default:
        return 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200';
    }
  };

  return (
    <section className="w-full max-w-6xl mx-auto my-8">
      <div className="mb-6 px-2">
        <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <Compass className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          Weather Intelligence & Activity Recommendations
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Rule-based planning advice generated deterministically from Open-Meteo current forecast
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Core Recommendations Cards */}
        <div className="space-y-3">
          <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider text-xs">
            Core Action Recommendations
          </h4>

          {recommendations.map((rec) => (
            <div
              key={rec.id}
              className={`p-4 rounded-2xl border transition-all duration-200 shadow-sm flex items-start gap-3.5 ${getSeverityStyle(
                rec.severity
              )}`}
            >
              <div className="p-2 rounded-xl bg-white/60 dark:bg-slate-800/80 shadow-sm shrink-0">
                {renderTypeIcon(rec.type)}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-sm tracking-tight">{rec.title}</span>
                  <span className="text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-md bg-white/60 dark:bg-slate-800/60 border border-current/20">
                    {rec.category}
                  </span>
                </div>
                <p className="text-sm font-medium mt-1 leading-relaxed opacity-90">{rec.message}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Activity Suitability Matrix */}
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 shadow-sm">
          <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider text-xs mb-4">
            Outdoor Activity Suitability
          </h4>

          <div className="space-y-4">
            {activities.map((act) => (
              <div
                key={act.name}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-white dark:bg-slate-800 shadow-sm border border-slate-200/50 dark:border-slate-700">
                      {renderActivityIcon(act.icon)}
                    </div>
                    <div>
                      <span className="text-sm font-bold text-slate-800 dark:text-slate-100 block">
                        {act.name}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {act.reason}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-full border ${getStatusBadge(
                        act.status
                      )}`}
                    >
                      {act.status} ({act.score}%)
                    </span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      act.score >= 80
                        ? 'bg-emerald-500'
                        : act.score >= 60
                        ? 'bg-blue-500'
                        : act.score >= 40
                        ? 'bg-amber-500'
                        : 'bg-rose-500'
                    }`}
                    style={{ width: `${act.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
