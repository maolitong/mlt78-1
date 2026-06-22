import MetricCards from '@/components/evaluation/MetricCards';
import ConfusionMatrix from '@/components/evaluation/ConfusionMatrix';
import ErrorSamples from '@/components/evaluation/ErrorSamples';

export default function EvaluationPage() {
  return (
    <div className="space-y-4">
      <MetricCards />
      <div className="grid grid-cols-2 gap-4">
        <ConfusionMatrix />
        <ErrorSamples />
      </div>
    </div>
  );
}
