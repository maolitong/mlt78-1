import TokenizerConfig from '@/components/preprocess/TokenizerConfig';
import SynonymEditor from '@/components/preprocess/SynonymEditor';

export default function PreprocessPage() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <TokenizerConfig />
      <SynonymEditor />
    </div>
  );
}
