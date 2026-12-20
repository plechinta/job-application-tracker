import { type ApplicationStatus } from '../../types/index';
import './StatsBar.css';

export interface StatsBarProps {
    stats: {
        total: number;
        applied: number;
        interview: number;
        offer: number;
        rejected: number;
    };
    activeFilters: ApplicationStatus[];
    onToggle: (status: ApplicationStatus) => void;
    onReset: () => void;
}





const StatsBar = ({ stats, activeFilters, onToggle, onReset }: StatsBarProps) => {
    const statuses: { label: ApplicationStatus; count: number }[] = [
        { label: 'Applied', count: stats.applied },
        { label: 'Interview', count: stats.interview },
        { label: 'Offer', count: stats.offer },
        { label: 'Rejected', count: stats.rejected },
    ];
    return (
        <div className="stats-bar">
            <button className={`stat-btn ${activeFilters.length === 0 ? 'active' : ''}`} onClick={onReset} type="button">Total: {stats.total}</button>
            {statuses.map((item) => (
                <button className={`stat-btn ${activeFilters.includes(item.label) ? 'active' : ''}`} key={item.label} type="button" onClick={() => onToggle(item.label)}>{item.label}: {item.count}</button>
            ))}
        </div>
    );
}

export default StatsBar;
