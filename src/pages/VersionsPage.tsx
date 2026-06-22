import VersionList from '@/components/versions/VersionList';
import VersionCompare from '@/components/versions/VersionCompare';

export default function VersionsPage() {
  return (
    <div className="grid grid-cols-12 gap-4">
      <div className="col-span-7">
        <VersionList />
      </div>
      <div className="col-span-5">
        <VersionCompare />
      </div>
    </div>
  );
}
