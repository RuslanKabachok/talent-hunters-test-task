const STATUS_LABELS = {
    'new': 'Нова',
    'in progress': 'В роботі',
    'done': 'Виконано',
};

function RequestCard({ request, onUpdateStatus }) {
    const { id, title, description, status, createdAt } = request;

    const canAdvance = status !== 'done';

    return (
        <div className={`card card--${status.replace(' ', '-')}`}>

            <div className="card__header">
                <span className="card__id">#{id.toString().slice(-4)}</span>
                <span className={`card__status status--${status.replace(' ', '-')}`}>
                    {STATUS_LABELS[status]}
                </span>
            </div>

            <h3 className="card__title">{title}</h3>
            <p className="card__description">{description}</p>

            <div className="card__footer">
                <span className="card__date">{createdAt}</span>

                {onUpdateStatus && canAdvance && (
                    <button
                        className="card__btn"
                        onClick={() => onUpdateStatus(id)}
                    >
                        {status === 'new' ? '▶ В роботу' : '✓ Виконано'}
                    </button>
                )}
            </div>
        </div>
    );
}

export default RequestCard;