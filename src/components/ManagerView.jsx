import { useState } from 'react';
import RequestCard from './RequestCard';

const FILTERS = ['all', 'new', 'in progress', 'done'];

const FILTER_LABELS = {
    'all': 'Всі',
    'new': 'Нові',
    'in progress': 'В роботі',
    'done': 'Виконано',
};

function ManagerView({ requests, onUpdateStatus }) {
    const [filter, setFilter] = useState('all');

    const filtered = filter === 'all'
        ? requests
        : requests.filter(r => r.status === filter);

    return (
        <div className="manager-view">
            <h2>Всі заявки ({requests.length})</h2>

            <div className="filters">
                {FILTERS.map(f => (
                    <button
                        key={f}
                        className={filter === f ? 'active' : ''}
                        onClick={() => setFilter(f)}
                    >
                        {FILTER_LABELS[f]}
                    </button>
                ))}
            </div>

            {filtered.length === 0 ? (
                <div className="empty">
                    <p>Заявок з таким статусом немає</p>
                </div>
            ) : (
                <div className="cards-grid">
                    {filtered.map(request => (
                        <RequestCard
                            key={request.id}
                            request={request}
                            onUpdateStatus={onUpdateStatus}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default ManagerView;