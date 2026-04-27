import RequestCard from './RequestCard';

function RequestList({ requests }) {
    if (requests.length === 0) {
        return (
            <div className="empty">
                <p>Заявок ще немає. Створіть першу! 👆</p>
            </div>
        );
    }

    return (
        <div className="list-container">
            <h2>Мої заявки ({requests.length})</h2>
            <div className="cards-grid">
                {requests.map(request => (
                    <RequestCard
                        key={request.id}
                        request={request}
                    />
                ))}
            </div>
        </div>
    );
}

export default RequestList;