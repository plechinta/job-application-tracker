import { useState, useEffect } from 'react';
import { getApplications, createApplication, deleteApplication, updateApplication } from '../../api/applications';
import { type Application, type ApplicationStatus } from '../../types/index';
import './DashboardPage.css';
import removeIcon from '../../assets/icons/remove.png';

const ALL_STATUSES: ApplicationStatus[] = ['Applied', 'Interview', 'Offer', 'Rejected'];

const DashboardPage = () => {
    const [applications, setApplications] = useState<Application[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [company, setCompany] = useState('');
    const [position, setPosition] = useState('');
    const [status, setStatus] = useState<ApplicationStatus>('Applied');
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilters, setStatusFilters] = useState<ApplicationStatus[]>([]);

    const statusCounts: Record<ApplicationStatus, number> = {
        Applied: applications.filter((app) => app.status === 'Applied').length,
        Interview: applications.filter((app) => app.status === 'Interview').length,
        Offer: applications.filter((app) => app.status === 'Offer').length,
        Rejected: applications.filter((app) => app.status === 'Rejected').length,
    };

    useEffect(() => {
        async function fetchApplications() {
            setLoading(true);
            try {
                const data = await getApplications();
                setApplications(data);
            } catch {
                setError('Failed to load applications');
            } finally {
                setLoading(false);
            }
        }
        fetchApplications();
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    const filteredApplications = applications.filter((app) => {
        const matchesStatus = statusFilters.length === 0 || statusFilters.includes(app.status);
        const matchesSearch =
            app.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
            app.position.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesStatus && matchesSearch;
    });

    const toggleStatusFilter = (targetStatus: ApplicationStatus) => {
        setStatusFilters((prev) =>
            prev.includes(targetStatus)
                ? prev.filter((item) => item !== targetStatus)
                : [...prev, targetStatus]
        );
    };

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!company.trim() || !position.trim()) return;

        try {
            const newApp = await createApplication({
                company: company.trim(),
                position: position.trim(),
                status,
            });
            setApplications((prev) => [...prev, newApp]);
            setCompany('');
            setPosition('');
        } catch {
            setError('Failed while creating new Application');
        }
    };

    const handleStatusChange = async (id: string, newStatus: ApplicationStatus) => {
        try {
            const updatedApp = await updateApplication(id, { status: newStatus });
            setApplications((prev) => prev.map((app) => (id === app._id ? updatedApp : app)));
        } catch {
            setError('Failed to update status');
        }
    };

    const handleDelete = async (id: string) => {
        try {
            await deleteApplication(id);
            setApplications((prev) => prev.filter((app) => app._id !== id));
        } catch {
            setError('Failed while deleting Application');
        }
    };

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <h1>Job Tracker</h1>
                <span className="total-count">Total: {applications.length}</span>
            </header>

            <main className="dashboard-content">
                <form onSubmit={handleAdd} className="add-form">
                    <input
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="company"
                    />
                    <input
                        value={position}
                        onChange={(e) => setPosition(e.target.value)}
                        placeholder="position"
                    />
                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value as ApplicationStatus)}
                    >
                        {ALL_STATUSES.map((s) => (
                            <option key={s} value={s}>
                                {s}
                            </option>
                        ))}
                    </select>
                    <button type="submit">+ Add</button>
                </form>

                <div className="filter-bar">
                    <input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search company or position..."
                    />
                    <select
                        value=""
                        onChange={(e) => {
                            if (e.target.value !== '') {
                                toggleStatusFilter(e.target.value as ApplicationStatus);
                            }
                        }}
                    >
                        <option value="">Filter by status...</option>
                        {ALL_STATUSES.filter((s) => !statusFilters.includes(s)).map((s) => (
                            <option key={s} value={s}>
                                {s} ({statusCounts[s]})
                            </option>
                        ))}
                    </select>
                </div>

                {statusFilters.length > 0 && (
                    <div className="active-filters">
                        {statusFilters.map((filter) => (
                            <span key={filter} className="filter-chip">
                                {filter} ({statusCounts[filter]})
                                <button type="button" onClick={() => toggleStatusFilter(filter)}>
                                    <img src={removeIcon} alt="Remove filter" className="remove-icon" />
                                </button>
                            </span>
                        ))}
                        <button
                            type="button"
                            className="clear-filters-btn"
                            onClick={() => setStatusFilters([])}
                        >
                            Clear all
                        </button>
                    </div>
                )}

                {filteredApplications.length === 0 ? (
                    <p>No matching applications.</p>
                ) : (
                    <div className="applications-list">
                        {filteredApplications.map((app) => (
                            <div className="application-card" key={app._id}>
                                <div className="application-company">{app.company}</div>
                                <div className="application-position">{app.position}</div>
                                <select
                                    value={app.status}
                                    className={`application-status status-${app.status.toLowerCase()}`}
                                    onChange={(e) =>
                                        handleStatusChange(app._id, e.target.value as ApplicationStatus)
                                    }
                                >
                                    {ALL_STATUSES.map((s) => (
                                        <option key={s} value={s}>
                                            {s}
                                        </option>
                                    ))}
                                </select>
                                <button onClick={() => handleDelete(app._id)} className="delete-btn">
                                    Delete
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

export default DashboardPage;