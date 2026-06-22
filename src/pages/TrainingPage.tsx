import HyperParamForm from '@/components/training/HyperParamForm';
import TrainingMonitor from '@/components/training/TrainingMonitor';

export default function TrainingPage() {
  return (
    <div className="grid grid-cols-12 gap-4">
      <div className="col-span-4">
        <HyperParamForm />
      </div>
      <div className="col-span-8">
        <TrainingMonitor />
      </div>
    </div>
  );
}
