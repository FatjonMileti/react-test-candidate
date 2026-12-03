import { Icon } from "./Icon";
import { SplitButton } from "./SplitButton";
import "./Toolbar.css";

interface ToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  onExport: () => void;
  onCreate: () => void;
}

export function Toolbar({
  search,
  onSearchChange,
  onExport,
  onCreate,
}: ToolbarProps) {
  return (
    <div className="toolbar">
      <div className="search">
        <Icon name="search" size={17} className="search__icon" />
        <input
          type="search"
          className="search__input"
          placeholder="Search..."
          aria-label="Search tasks"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
        />
        {search && (
          <button
            type="button"
            className="search__clear"
            aria-label="Clear search"
            onClick={() => onSearchChange("")}
          >
            <Icon name="close" size={14} />
          </button>
        )}
      </div>

      <div className="toolbar__actions">
        <button
          type="button"
          className="icon-btn"
          onClick={onExport}
          title="Export the current table view to PDF"
          aria-label="Export the current table view to PDF"
        >
          <Icon name="pdf" size={20} />
        </button>
        <SplitButton icon="plus" onClick={onCreate}>
          Create New
        </SplitButton>
      </div>
    </div>
  );
}
