import CorpusImport from '@/components/corpus/CorpusImport';
import CorpusTable from '@/components/corpus/CorpusTable';
import SplitConfig from '@/components/corpus/SplitConfig';

export default function CorpusPage() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-1">
          <CorpusImport />
        </div>
        <div className="col-span-2">
          <SplitConfig />
        </div>
      </div>
      <CorpusTable />
    </div>
  );
}
